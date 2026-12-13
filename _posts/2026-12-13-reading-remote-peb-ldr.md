---
layout: post
title: reading remote PEB.Ldr without NtQueryInformationProcess
description:
---
i used `NtQueryInformationProcess` to get the PEB of the remote process and then walk the module list from `PPEB->Ldr`. i recently realized that we can read the `PEB.Ldr` without `NtQueryInformationProcess` for a remote process. for all processes, ntdll is mapped from the same address and the `PEB.Ldr` is a global variable inside ntdll.

```
0:007> dt nt!_PEB @$PEB Ldr
ntdll!_PEB
   +0x018 Ldr : 0x00007ffa`f2e5c4c0 _PEB_LDR_DATA
```

```
0:022> dt nt!_PEB @$PEB Ldr
ntdll!_PEB
   +0x018 Ldr : 0x00007ffa`f2e5c4c0 _PEB_LDR_DATA
```

see? the processes are isolated but the addresses are the same! obviously the content differ on those two processes, to verify it let's look those from windbg. (i substracted 0x10 from the `LIST_ENTRY.Flink/Blink` because it points to `LDR_DATA_TABLE_ENTRY.InMemoryOrderLinks`, not `LDR_DATA_TABLE_ENTRY.InLoadOrderLinks`)

```
0:007> dt ntdll!_PEB_LDR_DATA 0x00007ffa`f2e5c4c0
   +0x000 Length           : 0x58
   +0x004 Initialized      : 0x1 ''
   +0x008 SsHandle         : (null) 
   +0x010 InLoadOrderModuleList : _LIST_ENTRY [ 0x00000151`bc7d3240 - 0x00000151`bc819a60 ]
   +0x020 InMemoryOrderModuleList : _LIST_ENTRY [ 0x00000151`bc7d3250 - 0x00000151`bc819a70 ]
   +0x030 InInitializationOrderModuleList : _LIST_ENTRY [ 0x00000151`bc7d30d0 - 0x00000151`bc81a070 ]
   +0x040 EntryInProgress  : (null) 
   +0x048 ShutdownInProgress : 0 ''
   +0x050 ShutdownThreadId : (null) 
0:007> dx -r1 (*((ntdll!_LIST_ENTRY *)0x7ffaf2e5c4e0))
(*((ntdll!_LIST_ENTRY *)0x7ffaf2e5c4e0))                 [Type: _LIST_ENTRY]
    [+0x000] Flink            : 0x151bc7d3250 [Type: _LIST_ENTRY *]
    [+0x008] Blink            : 0x151bc819a70 [Type: _LIST_ENTRY *]
0:007> dt ntdll!_LDR_DATA_TABLE_ENTRY (0x151bc819a70-0x10)
   +0x000 InLoadOrderLinks : _LIST_ENTRY [ 0x00007ffa`f2e5c4d0 - 0x00000151`bc81a640 ]
   +0x010 InMemoryOrderLinks : _LIST_ENTRY [ 0x00007ffa`f2e5c4e0 - 0x00000151`bc81a650 ]
   +0x020 InInitializationOrderLinks : _LIST_ENTRY [ 0x00000151`bc81a660 - 0x00000151`bc81ab20 ]
   +0x030 DllBase          : 0x00007ffa`ef560000 Void
   +0x038 EntryPoint       : 0x00007ffa`ef566930 Void
   +0x040 SizeOfImage      : 0x33000
   +0x048 FullDllName      : _UNICODE_STRING "C:\Windows\SYSTEM32\ntmarta.dll"
   +0x058 BaseDllName      : _UNICODE_STRING "ntmarta.dll"
```

```
0:022> dt nt!_PEB_LDR_DATA 0x00007ffa`f2e5c4c0 
ntdll!_PEB_LDR_DATA
   +0x000 Length           : 0x58
   +0x004 Initialized      : 0x1 ''
   +0x008 SsHandle         : (null) 
   +0x010 InLoadOrderModuleList : _LIST_ENTRY [ 0x00000219`20804f40 - 0x00000219`4251b370 ]
   +0x020 InMemoryOrderModuleList : _LIST_ENTRY [ 0x00000219`20804f50 - 0x00000219`4251b380 ]
   +0x030 InInitializationOrderModuleList : _LIST_ENTRY [ 0x00000219`20804dd0 - 0x00000219`4251b390 ]
   +0x040 EntryInProgress  : (null) 
   +0x048 ShutdownInProgress : 0 ''
   +0x050 ShutdownThreadId : (null) 
0:022> dx -r1 (*((ntdll!_LIST_ENTRY *)0x7ffaf2e5c4e0))
(*((ntdll!_LIST_ENTRY *)0x7ffaf2e5c4e0))                 [Type: _LIST_ENTRY]
    [+0x000] Flink            : 0x21920804f50 [Type: _LIST_ENTRY *]
    [+0x008] Blink            : 0x2194251b380 [Type: _LIST_ENTRY *]
0:022> dt ntdll!_LDR_DATA_TABLE_ENTRY (0x2194251b380-0x10)
   +0x000 InLoadOrderLinks : _LIST_ENTRY [ 0x00007ffa`f2e5c4d0 - 0x00000219`4251a830 ]
   +0x010 InMemoryOrderLinks : _LIST_ENTRY [ 0x00007ffa`f2e5c4e0 - 0x00000219`4251a840 ]
   +0x020 InInitializationOrderLinks : _LIST_ENTRY [ 0x00007ffa`f2e5c4f0 - 0x00000219`4251a850 ]
   +0x030 DllBase          : 0x00007ffa`c8f50000 Void
   +0x038 EntryPoint       : 0x00007ffa`c8f5e640 Void
   +0x040 SizeOfImage      : 0xc3000
   +0x048 FullDllName      : _UNICODE_STRING "C:\Windows\System32\Windows.Web.dll"
   +0x058 BaseDllName      : _UNICODE_STRING "Windows.Web.dll"
   ...
```

putting it into code:

```
PS C:\Temp> .\a.exe 6788  
[*] our PPEB->Ldr: 0x00007FFAF2E5C4C0  
[0] 0x00007FF73B790000 EntryPoint: 0x00007FF73B7B3BD0 notepad.exe  
[1] 0x00007FFAF2CF0000 EntryPoint: 0x0000000000000000 ntdll.dll  
[2] 0x00007FFAF2250000 EntryPoint: 0x00007FFAF2267410 KERNEL32.DLL  
[3] 0x00007FFAF0500000 EntryPoint: 0x00007FFAF0549540 KERNELBASE.dll  
[4] 0x00007FFAF1ED0000 EntryPoint: 0x00007FFAF1ED4900 GDI32.dll  
[5] 0x00007FFAF09B0000 EntryPoint: 0x0000000000000000 win32u.dll  
...
[40] 0x00007FFAEF560000 EntryPoint: 0x00007FFAEF566930 ntmarta.dll  
  
[*] 41 modules
```

```
PS C:\Temp> .\a.exe 10372  
[*] our PPEB->Ldr: 0x00007FFAF2E5C4C0  
[0] 0x00007FF64C060000 EntryPoint: 0x00007FF64C068000 CalculatorApp.exe  
[1] 0x00007FFAF2CF0000 EntryPoint: 0x0000000000000000 ntdll.dll  
[2] 0x00007FFAF2250000 EntryPoint: 0x00007FFAF2267410 KERNEL32.DLL  
[3] 0x00007FFAF0500000 EntryPoint: 0x00007FFAF0549540 KERNELBASE.dll  
[4] 0x00007FFA73F70000 EntryPoint: 0x00007FFA742B5440 CalculatorApp.dll  
[5] 0x00007FFAF0BF0000 EntryPoint: 0x00007FFAF0BF93C0 BCrypt.dll  
...
[113] 0x00007FFAC8F50000 EntryPoint: 0x00007FFAC8F5E640 Windows.Web.dll  
  
[*] 114 modules
```

```c
int main(int argc, char** argv) {
    if (argc != 2) {
        printf("usage: %s <pid>\n", argv[0]);
        return 1;
    }

    DWORD pid = atoi(argv[1]);
    HANDLE hProc = OpenProcess(PROCESS_VM_READ, FALSE, pid);
    if (!hProc) {
        printf("[!] OpenProcess: %lu\n", GetLastError());
        return 1;
    }

    PPEB ourPeb = (PPEB)__readgsqword(0x60);
    PPEB_LDR_DATA ourLdr = ourPeb->Ldr;

    printf("[*] our PEB.Ldr: 0x%p\n", ourLdr);

    LIST_ENTRY head;
    SIZE_T bytesRead;
    if (!ReadProcessMemory(hProc, (PBYTE)ourLdr + 0x20, &head, sizeof(head), &bytesRead)) {
        printf("[!] ReadProcessMemory: %lu\n", GetLastError());
        return 1;
    }

    ULONG_PTR headEntry = (ULONG_PTR)ourLdr + 0x20 - 0x10;
    ULONG_PTR current = (ULONG_PTR)head.Flink - 0x10;
    int i = 0;

    while (current != headEntry && current != 0) {
        LDR_DATA_TABLE_ENTRY entry;
        if (!ReadProcessMemory(hProc, (PVOID)current, &entry, sizeof(entry), &bytesRead)) {
            printf("[!] Read entry %d: %lu\n", i, GetLastError());
            break;
        }

        wchar_t name[260] = {0};
        if (entry.BaseDllName.Length > 0 && entry.BaseDllName.Buffer) {
            ReadProcessMemory(hProc, entry.BaseDllName.Buffer,
                              name,
                              min(entry.BaseDllName.Length, sizeof(name) - 1),
                              &bytesRead);
            name[bytesRead] = 0;
        }

        printf("[%d] 0x%p  EntryPoint: 0x%p  %ws\n",
               i, entry.DllBase, entry.EntryPoint, name);

        current = (ULONG_PTR)entry.InMemoryOrderLinks.Flink - 0x10;
        i++;
    }

    printf("\n[*] %d modules\n", i);
    CloseHandle(hProc);
    return 0;
}

```

references:
- https://www.geoffchappell.com/studies/windows/km/ntoskrnl/inc/api/ntpsapi_x/peb_ldr_data.htm