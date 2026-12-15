window.BENCHMARK_DATA = {
  "lastUpdate": 1797310335382,
  "repoUrl": "https://github.com/wiggels/blockdev",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9e7e4032bd9176e4bf0f5092a377c0e7d12d601",
          "message": "Merge pull request #2 from wiggels/ci-bench-infra\n\nci: benchmark history, perf budgets, and full workflow suite",
          "timestamp": "2026-09-04T15:31:51-05:00",
          "tree_id": "c03bca07d46f9e55b3664dabb6c56d2c6b3370e9",
          "url": "https://github.com/wiggels/blockdev/commit/e9e7e4032bd9176e4bf0f5092a377c0e7d12d601"
        },
        "date": 1788554085262,
        "tool": "cargo",
        "benches": [
          {
            "name": "get_devices/spawn_only",
            "value": 2683920,
            "range": "± 13743",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/parse_live_output",
            "value": 2387,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/full_request",
            "value": 2699489,
            "range": "± 12785",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/small_realistic",
            "value": 18124,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_human_size",
            "value": 219584,
            "range": "± 953",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_byte_size",
            "value": 87580,
            "range": "± 603",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/size_string_heavy_1024",
            "value": 436834,
            "range": "± 5660",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_small",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/non_system_filter_small",
            "value": 174,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_hit",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_256",
            "value": 1305,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "17b0ec0897347ad00392d86cdba950e3cb7b4746",
          "message": "Merge pull request #9 from wiggels/fix-bench-cache\n\nci: wipe target/criterion before benching",
          "timestamp": "2026-09-04T15:53:13-05:00",
          "tree_id": "b979a26ac02f1970daba4d0bdf5a82fd35be3f87",
          "url": "https://github.com/wiggels/blockdev/commit/17b0ec0897347ad00392d86cdba950e3cb7b4746"
        },
        "date": 1788555375404,
        "tool": "cargo",
        "benches": [
          {
            "name": "get_devices/spawn_only",
            "value": 2720612,
            "range": "± 40040",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/parse_live_output",
            "value": 2183,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/full_request",
            "value": 2766495,
            "range": "± 70243",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/small_realistic",
            "value": 16054,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_human_size",
            "value": 189525,
            "range": "± 2800",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_byte_size",
            "value": 80023,
            "range": "± 731",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/size_string_heavy_1024",
            "value": 345552,
            "range": "± 1308",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_small",
            "value": 143,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "filters/non_system_filter_small",
            "value": 168,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_hit",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_256",
            "value": 1307,
            "range": "± 22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e75108f6388fcc38adaf37a93ac63ccb3188c80",
          "message": "Merge pull request #10 from wiggels/release-plz-2026-09-04T20-53-47Z\n\nchore: release v0.4.2",
          "timestamp": "2026-09-04T15:58:58-05:00",
          "tree_id": "d945e4d09f39b6566a983f65b39ddb2493be2b62",
          "url": "https://github.com/wiggels/blockdev/commit/6e75108f6388fcc38adaf37a93ac63ccb3188c80"
        },
        "date": 1788555687826,
        "tool": "cargo",
        "benches": [
          {
            "name": "get_devices/spawn_only",
            "value": 1335665,
            "range": "± 16253",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/parse_live_output",
            "value": 1403,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "get_devices/full_request",
            "value": 1340815,
            "range": "± 49817",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/small_realistic",
            "value": 9208,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_human_size",
            "value": 109695,
            "range": "± 2258",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/large_256_disks_byte_size",
            "value": 43284,
            "range": "± 1538",
            "unit": "ns/iter"
          },
          {
            "name": "parse_lsblk/size_string_heavy_1024",
            "value": 190087,
            "range": "± 1453",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_small",
            "value": 99,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "filters/non_system_filter_small",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_hit",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_filter_256",
            "value": 663,
            "range": "± 19",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f58435a55c3f3ad496a05d7d7022e914d07d489e",
          "message": "Merge pull request #4 from wiggels/sysfs-backend\n\nfeat!: walk /sys directly, drop lsblk and JSON parsing",
          "timestamp": "2026-09-04T16:12:02-05:00",
          "tree_id": "640037a38374d1052017934fa32500140b6f2f0c",
          "url": "https://github.com/wiggels/blockdev/commit/f58435a55c3f3ad496a05d7d7022e914d07d489e"
        },
        "date": 1788556443749,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 1155301,
            "range": "± 25853",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 18753807,
            "range": "± 572561",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3393,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 104,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3279,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 694112,
            "range": "± 3866",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2910734,
            "range": "± 26322",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fcc2a0db70c6cb739dca3f08b508eeeca51f4a6",
          "message": "Merge pull request #11 from wiggels/release-plz-2026-09-04T21-12-34Z\n\nchore: release v0.5.0",
          "timestamp": "2026-09-04T16:18:01-05:00",
          "tree_id": "500370121b8108d3589ba87b4f158b80479e387f",
          "url": "https://github.com/wiggels/blockdev/commit/6fcc2a0db70c6cb739dca3f08b508eeeca51f4a6"
        },
        "date": 1788556781598,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 1053133,
            "range": "± 13236",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 16694398,
            "range": "± 590185",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3478,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 90,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3280,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 654325,
            "range": "± 4947",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2687969,
            "range": "± 18341",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48c5e4acf89cb54b32baf684eb5a84513c037a6d",
          "message": "Merge pull request #5 from wiggels/device-identifiers\n\nfeat: add uuid, partuuid, fstype, label, partlabel, wwn, serial, model",
          "timestamp": "2026-09-04T16:34:55-05:00",
          "tree_id": "575563690d6d80c77d0130d2c46b0e8268657fee",
          "url": "https://github.com/wiggels/blockdev/commit/48c5e4acf89cb54b32baf684eb5a84513c037a6d"
        },
        "date": 1788557796216,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 325224,
            "range": "± 10998",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 5922346,
            "range": "± 137999",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 2221,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2276,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 220065,
            "range": "± 6693",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 1331946,
            "range": "± 54172",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cce07d74cccad560166408888865f4bd21d5c3fb",
          "message": "Merge pull request #13 from wiggels/fix-model-padding\n\nfix: trim the space padded model string from ID_MODEL_ENC",
          "timestamp": "2026-09-04T16:42:21-05:00",
          "tree_id": "4d2dabda8f2b9ec22d400f02cce08c3896f46782",
          "url": "https://github.com/wiggels/blockdev/commit/cce07d74cccad560166408888865f4bd21d5c3fb"
        },
        "date": 1788558237613,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 402603,
            "range": "± 8343",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 6976832,
            "range": "± 102118",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 2989,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 144,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2727,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 271724,
            "range": "± 3760",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 1573462,
            "range": "± 51581",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec79f03e68a33c4c3a5a135553d93fc89989efcb",
          "message": "Merge pull request #14 from wiggels/release-plz-2026-09-04T21-42-52Z\n\nchore: release v0.6.0",
          "timestamp": "2026-09-04T16:45:54-05:00",
          "tree_id": "1bca52f2357d573a0622ec23ed6ba5d7b39bcc3f",
          "url": "https://github.com/wiggels/blockdev/commit/ec79f03e68a33c4c3a5a135553d93fc89989efcb"
        },
        "date": 1788558459592,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 903209,
            "range": "± 2695",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 15167403,
            "range": "± 274124",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 2714,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2577,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 583578,
            "range": "± 3515",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2269415,
            "range": "± 8170",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a93a02ff814ad7e38551e89a6c3717d13bfe73b",
          "message": "Merge pull request #15 from wiggels/bench-same-runner-ab\n\nci: gate benches against the merge base on the same runner",
          "timestamp": "2026-09-04T16:52:31-05:00",
          "tree_id": "78caf18905f7efb4df8e4dae3f078de7f519f2c6",
          "url": "https://github.com/wiggels/blockdev/commit/4a93a02ff814ad7e38551e89a6c3717d13bfe73b"
        },
        "date": 1788558856751,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 1043961,
            "range": "± 17186",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 17496525,
            "range": "± 359710",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3723,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 165,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3522,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 701557,
            "range": "± 3263",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2705220,
            "range": "± 21535",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ad5e2b4eaf365e59eeba34640efb78bf71ffa4a",
          "message": "Merge pull request #16 from wiggels/release-plz-2026-09-04T21-53-01Z\n\nchore: release v0.6.1",
          "timestamp": "2026-09-04T16:54:55-05:00",
          "tree_id": "1e593b837296e13ca73e711ef60cae9475adfe3d",
          "url": "https://github.com/wiggels/blockdev/commit/8ad5e2b4eaf365e59eeba34640efb78bf71ffa4a"
        },
        "date": 1788559000159,
        "tool": "cargo",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 1046681,
            "range": "± 14071",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 16707324,
            "range": "± 196139",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3721,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 165,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3551,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 699517,
            "range": "± 19348",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2655800,
            "range": "± 28555",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c686af7f793727273e21343ad588ad0bde573bd7",
          "message": "Merge pull request #17 from wiggels/bench-normalized",
          "timestamp": "2026-09-04T17:25:07-05:00",
          "tree_id": "0035c9ae3245f9893e9029cc0d148c38a432ae7f",
          "url": "https://github.com/wiggels/blockdev/commit/c686af7f793727273e21343ad588ad0bde573bd7"
        },
        "date": 1788560822215,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 92097,
            "range": "± 689",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 110617,
            "range": "± 1746",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 1168220,
            "range": "± 6101",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 20350880,
            "range": "± 879184",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3495,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 103,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3276,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 752926,
            "range": "± 5694",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2933909,
            "range": "± 45885",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37096c0813a62e20810a5f38631774b3b2645d05",
          "message": "Merge pull request #18 from wiggels/release-plz-2026-09-04T22-25-38Z",
          "timestamp": "2026-09-04T23:08:20-05:00",
          "tree_id": "d494d50ddf1d36dd1b2801019d2133453b13feb3",
          "url": "https://github.com/wiggels/blockdev/commit/37096c0813a62e20810a5f38631774b3b2645d05"
        },
        "date": 1788581422388,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 81532,
            "range": "± 2106",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 102492,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 1041727,
            "range": "± 7812",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 16592799,
            "range": "± 477346",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 3723,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 90,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 3521,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 699008,
            "range": "± 3334",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2651559,
            "range": "± 28800",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4fff4c0bf99356be0ec29da7eb5ed85d0ea9e5",
          "message": "Merge pull request #23 from wiggels/release-plz-2026-12-05T18-02-55Z",
          "timestamp": "2026-12-05T12:04:21-06:00",
          "tree_id": "efc0f80050fdad42fdc8e25da8afa501ef57a815",
          "url": "https://github.com/wiggels/blockdev/commit/fd4fff4c0bf99356be0ec29da7eb5ed85d0ea9e5"
        },
        "date": 1796494005006,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 92153,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 93960,
            "range": "± 586",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 1114281,
            "range": "± 11116",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 18128207,
            "range": "± 587155",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 6793,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 104,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2543,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 707294,
            "range": "± 3017",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 3307389,
            "range": "± 21481",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "09154100f0e0126bf7a8f30e90f5cd62e7230884",
          "message": "Merge pull request #27 from wiggels/dependabot/cargo/cargo-patch-and-minor-6ecf85a799\n\nchore(deps)(deps): bump the cargo-patch-and-minor group with 2 updates",
          "timestamp": "2026-12-14T22:30:10-06:00",
          "tree_id": "803f2d64e40a550c4fc758fabf5c6473f2704fcb",
          "url": "https://github.com/wiggels/blockdev/commit/09154100f0e0126bf7a8f30e90f5cd62e7230884"
        },
        "date": 1797309170191,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 68467,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 25659,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 298463,
            "range": "± 1265",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 5420585,
            "range": "± 16797",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 4920,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 1609,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 321527,
            "range": "± 1097",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 1689403,
            "range": "± 4851",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6faab7720156c3f1f505db7cb3226f58ef71dfbc",
          "message": "Merge pull request #28 from wiggels/release-plz-2026-12-15T04-30-24Z\n\nchore: release v0.6.3",
          "timestamp": "2026-12-14T22:33:22-06:00",
          "tree_id": "143e848c30325062545b201b98f4c0be6433f627",
          "url": "https://github.com/wiggels/blockdev/commit/6faab7720156c3f1f505db7cb3226f58ef71dfbc"
        },
        "date": 1797309334240,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 68086,
            "range": "± 283",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 25302,
            "range": "± 305",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 298735,
            "range": "± 1393",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 5449530,
            "range": "± 93246",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 4843,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 1618,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 320274,
            "range": "± 585",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 1672746,
            "range": "± 4795",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d957d54601384f62a6d5f80ddf7ef8e6880cfd50",
          "message": "Merge pull request #29 from wiggels/fix/rustix-advisory\n\nchore(deps): bump rustix to 1.1.6 (RUSTSEC-2026-0486)",
          "timestamp": "2026-12-14T22:42:59-06:00",
          "tree_id": "d143ff2e4fe244d7cdfbd4f207118b810a7d799e",
          "url": "https://github.com/wiggels/blockdev/commit/d957d54601384f62a6d5f80ddf7ef8e6880cfd50"
        },
        "date": 1797309910805,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 67908,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 25393,
            "range": "± 575",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 298550,
            "range": "± 3163",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 5473369,
            "range": "± 31751",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 4861,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 1611,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 320059,
            "range": "± 1522",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 1661322,
            "range": "± 5364",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ac46a57ef327416fb3468c4c1b672e01e63ab86",
          "message": "Merge pull request #30 from wiggels/ci/codecov-comment\n\nci: full codecov report in pr comments",
          "timestamp": "2026-12-14T22:46:27-06:00",
          "tree_id": "017cabe928d5666d4bfb53560a5e9dad4b9b0c20",
          "url": "https://github.com/wiggels/blockdev/commit/5ac46a57ef327416fb3468c4c1b672e01e63ab86"
        },
        "date": 1797310114398,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 81449,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 88104,
            "range": "± 506",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 1020571,
            "range": "± 11363",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 16964176,
            "range": "± 422987",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 6884,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 165,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2642,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 679234,
            "range": "± 3740",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 3103944,
            "range": "± 46259",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f75f4e0745cc78ea05e132a0e9ef67b8f891f3d9",
          "message": "Merge pull request #31 from wiggels/release-plz-2026-12-15T04-46-59Z\n\nchore: release v0.6.4",
          "timestamp": "2026-12-14T22:50:06-06:00",
          "tree_id": "695cab418b7ae383deb018433b0f6d5b25345fd5",
          "url": "https://github.com/wiggels/blockdev/commit/f75f4e0745cc78ea05e132a0e9ef67b8f891f3d9"
        },
        "date": 1797310333632,
        "tool": "cargo",
        "benches": [
          {
            "name": "calib/cpu",
            "value": 82233,
            "range": "± 5088",
            "unit": "ns/iter"
          },
          {
            "name": "calib/syscall",
            "value": 84396,
            "range": "± 3929",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/16",
            "value": 1009328,
            "range": "± 57195",
            "unit": "ns/iter"
          },
          {
            "name": "walk/disks/256",
            "value": 15911818,
            "range": "± 784985",
            "unit": "ns/iter"
          },
          {
            "name": "filters/system_256",
            "value": 5830,
            "range": "± 288",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 167,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 2280,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "live/get_devices",
            "value": 593669,
            "range": "± 36030",
            "unit": "ns/iter"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 2753232,
            "range": "± 136606",
            "unit": "ns/iter"
          }
        ]
      }
    ],
    "Normalized (x calibration, lower is better)": [
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c686af7f793727273e21343ad588ad0bde573bd7",
          "message": "Merge pull request #17 from wiggels/bench-normalized",
          "timestamp": "2026-09-04T17:25:07-05:00",
          "tree_id": "0035c9ae3245f9893e9029cc0d148c38a432ae7f",
          "url": "https://github.com/wiggels/blockdev/commit/c686af7f793727273e21343ad588ad0bde573bd7"
        },
        "date": 1788560823807,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 10.5609,
            "range": "± 0.0552",
            "unit": "x calib/syscall",
            "extra": "raw 1,168,220 ns/iter, calib/syscall 110,617 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 183.9761,
            "range": "± 7.948",
            "unit": "x calib/syscall",
            "extra": "raw 20,350,880 ns/iter, calib/syscall 110,617 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0379,
            "range": "± 0.0012",
            "unit": "x calib/cpu",
            "extra": "raw 3,495 ns/iter, calib/cpu 92,097 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0011,
            "range": "± 0.0",
            "unit": "x calib/cpu",
            "extra": "raw 103 ns/iter, calib/cpu 92,097 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0356,
            "range": "± 0.001",
            "unit": "x calib/cpu",
            "extra": "raw 3,276 ns/iter, calib/cpu 92,097 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 6.8066,
            "range": "± 0.0515",
            "unit": "x calib/syscall",
            "extra": "raw 752,926 ns/iter, calib/syscall 110,617 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 26.5231,
            "range": "± 0.4148",
            "unit": "x calib/syscall",
            "extra": "raw 2,933,909 ns/iter, calib/syscall 110,617 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37096c0813a62e20810a5f38631774b3b2645d05",
          "message": "Merge pull request #18 from wiggels/release-plz-2026-09-04T22-25-38Z",
          "timestamp": "2026-09-04T23:08:20-05:00",
          "tree_id": "d494d50ddf1d36dd1b2801019d2133453b13feb3",
          "url": "https://github.com/wiggels/blockdev/commit/37096c0813a62e20810a5f38631774b3b2645d05"
        },
        "date": 1788581424509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 10.164,
            "range": "± 0.0762",
            "unit": "x calib/syscall",
            "extra": "raw 1,041,727 ns/iter, calib/syscall 102,492 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 161.8936,
            "range": "± 4.6574",
            "unit": "x calib/syscall",
            "extra": "raw 16,592,799 ns/iter, calib/syscall 102,492 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0457,
            "range": "± 0.0004",
            "unit": "x calib/cpu",
            "extra": "raw 3,723 ns/iter, calib/cpu 81,532 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0011,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 90 ns/iter, calib/cpu 81,532 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0432,
            "range": "± 0.0002",
            "unit": "x calib/cpu",
            "extra": "raw 3,521 ns/iter, calib/cpu 81,532 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 6.8201,
            "range": "± 0.0325",
            "unit": "x calib/syscall",
            "extra": "raw 699,008 ns/iter, calib/syscall 102,492 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 25.8709,
            "range": "± 0.281",
            "unit": "x calib/syscall",
            "extra": "raw 2,651,559 ns/iter, calib/syscall 102,492 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4fff4c0bf99356be0ec29da7eb5ed85d0ea9e5",
          "message": "Merge pull request #23 from wiggels/release-plz-2026-12-05T18-02-55Z",
          "timestamp": "2026-12-05T12:04:21-06:00",
          "tree_id": "efc0f80050fdad42fdc8e25da8afa501ef57a815",
          "url": "https://github.com/wiggels/blockdev/commit/fd4fff4c0bf99356be0ec29da7eb5ed85d0ea9e5"
        },
        "date": 1796494007302,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.8591,
            "range": "± 0.1183",
            "unit": "x calib/syscall",
            "extra": "raw 1,114,281 ns/iter, calib/syscall 93,960 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 192.9354,
            "range": "± 6.249",
            "unit": "x calib/syscall",
            "extra": "raw 18,128,207 ns/iter, calib/syscall 93,960 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0737,
            "range": "± 0.0002",
            "unit": "x calib/cpu",
            "extra": "raw 6,793 ns/iter, calib/cpu 92,153 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0011,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 104 ns/iter, calib/cpu 92,153 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0276,
            "range": "± 0.0001",
            "unit": "x calib/cpu",
            "extra": "raw 2,543 ns/iter, calib/cpu 92,153 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 7.5276,
            "range": "± 0.0321",
            "unit": "x calib/syscall",
            "extra": "raw 707,294 ns/iter, calib/syscall 93,960 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 35.2,
            "range": "± 0.2286",
            "unit": "x calib/syscall",
            "extra": "raw 3,307,389 ns/iter, calib/syscall 93,960 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "09154100f0e0126bf7a8f30e90f5cd62e7230884",
          "message": "Merge pull request #27 from wiggels/dependabot/cargo/cargo-patch-and-minor-6ecf85a799\n\nchore(deps)(deps): bump the cargo-patch-and-minor group with 2 updates",
          "timestamp": "2026-12-14T22:30:10-06:00",
          "tree_id": "803f2d64e40a550c4fc758fabf5c6473f2704fcb",
          "url": "https://github.com/wiggels/blockdev/commit/09154100f0e0126bf7a8f30e90f5cd62e7230884"
        },
        "date": 1797309171991,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.6319,
            "range": "± 0.0493",
            "unit": "x calib/syscall",
            "extra": "raw 298,463 ns/iter, calib/syscall 25,659 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 211.2547,
            "range": "± 0.6546",
            "unit": "x calib/syscall",
            "extra": "raw 5,420,585 ns/iter, calib/syscall 25,659 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0719,
            "range": "± 0.0006",
            "unit": "x calib/cpu",
            "extra": "raw 4,920 ns/iter, calib/cpu 68,467 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0012,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 82 ns/iter, calib/cpu 68,467 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0235,
            "range": "± 0.0001",
            "unit": "x calib/cpu",
            "extra": "raw 1,609 ns/iter, calib/cpu 68,467 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 12.5308,
            "range": "± 0.0428",
            "unit": "x calib/syscall",
            "extra": "raw 321,527 ns/iter, calib/syscall 25,659 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 65.8406,
            "range": "± 0.1891",
            "unit": "x calib/syscall",
            "extra": "raw 1,689,403 ns/iter, calib/syscall 25,659 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6faab7720156c3f1f505db7cb3226f58ef71dfbc",
          "message": "Merge pull request #28 from wiggels/release-plz-2026-12-15T04-30-24Z\n\nchore: release v0.6.3",
          "timestamp": "2026-12-14T22:33:22-06:00",
          "tree_id": "143e848c30325062545b201b98f4c0be6433f627",
          "url": "https://github.com/wiggels/blockdev/commit/6faab7720156c3f1f505db7cb3226f58ef71dfbc"
        },
        "date": 1797309335970,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.8068,
            "range": "± 0.0551",
            "unit": "x calib/syscall",
            "extra": "raw 298,735 ns/iter, calib/syscall 25,302 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 215.3794,
            "range": "± 3.6853",
            "unit": "x calib/syscall",
            "extra": "raw 5,449,530 ns/iter, calib/syscall 25,302 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0711,
            "range": "± 0.0004",
            "unit": "x calib/cpu",
            "extra": "raw 4,843 ns/iter, calib/cpu 68,086 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0012,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 82 ns/iter, calib/cpu 68,086 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0238,
            "range": "± 0.0003",
            "unit": "x calib/cpu",
            "extra": "raw 1,618 ns/iter, calib/cpu 68,086 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 12.6581,
            "range": "± 0.0231",
            "unit": "x calib/syscall",
            "extra": "raw 320,274 ns/iter, calib/syscall 25,302 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 66.1112,
            "range": "± 0.1895",
            "unit": "x calib/syscall",
            "extra": "raw 1,672,746 ns/iter, calib/syscall 25,302 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d957d54601384f62a6d5f80ddf7ef8e6880cfd50",
          "message": "Merge pull request #29 from wiggels/fix/rustix-advisory\n\nchore(deps): bump rustix to 1.1.6 (RUSTSEC-2026-0486)",
          "timestamp": "2026-12-14T22:42:59-06:00",
          "tree_id": "d143ff2e4fe244d7cdfbd4f207118b810a7d799e",
          "url": "https://github.com/wiggels/blockdev/commit/d957d54601384f62a6d5f80ddf7ef8e6880cfd50"
        },
        "date": 1797309912755,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.7572,
            "range": "± 0.1246",
            "unit": "x calib/syscall",
            "extra": "raw 298,550 ns/iter, calib/syscall 25,393 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 215.5464,
            "range": "± 1.2504",
            "unit": "x calib/syscall",
            "extra": "raw 5,473,369 ns/iter, calib/syscall 25,393 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0716,
            "range": "± 0.0005",
            "unit": "x calib/cpu",
            "extra": "raw 4,861 ns/iter, calib/cpu 67,908 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.0012,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 81 ns/iter, calib/cpu 67,908 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0237,
            "range": "± 0.0001",
            "unit": "x calib/cpu",
            "extra": "raw 1,611 ns/iter, calib/cpu 67,908 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 12.6042,
            "range": "± 0.0599",
            "unit": "x calib/syscall",
            "extra": "raw 320,059 ns/iter, calib/syscall 25,393 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 65.4244,
            "range": "± 0.2112",
            "unit": "x calib/syscall",
            "extra": "raw 1,661,322 ns/iter, calib/syscall 25,393 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ac46a57ef327416fb3468c4c1b672e01e63ab86",
          "message": "Merge pull request #30 from wiggels/ci/codecov-comment\n\nci: full codecov report in pr comments",
          "timestamp": "2026-12-14T22:46:27-06:00",
          "tree_id": "017cabe928d5666d4bfb53560a5e9dad4b9b0c20",
          "url": "https://github.com/wiggels/blockdev/commit/5ac46a57ef327416fb3468c4c1b672e01e63ab86"
        },
        "date": 1797310116298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.5837,
            "range": "± 0.129",
            "unit": "x calib/syscall",
            "extra": "raw 1,020,571 ns/iter, calib/syscall 88,104 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 192.5472,
            "range": "± 4.801",
            "unit": "x calib/syscall",
            "extra": "raw 16,964,176 ns/iter, calib/syscall 88,104 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0845,
            "range": "± 0.0006",
            "unit": "x calib/cpu",
            "extra": "raw 6,884 ns/iter, calib/cpu 81,449 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.002,
            "range": "± 0",
            "unit": "x calib/cpu",
            "extra": "raw 165 ns/iter, calib/cpu 81,449 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0324,
            "range": "± 0.0001",
            "unit": "x calib/cpu",
            "extra": "raw 2,642 ns/iter, calib/cpu 81,449 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 7.7095,
            "range": "± 0.0424",
            "unit": "x calib/syscall",
            "extra": "raw 679,234 ns/iter, calib/syscall 88,104 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 35.2305,
            "range": "± 0.525",
            "unit": "x calib/syscall",
            "extra": "raw 3,103,944 ns/iter, calib/syscall 88,104 ns/iter on this runner"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wiggels@gmail.com",
            "name": "Hunter Wigelsworth",
            "username": "wiggels"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f75f4e0745cc78ea05e132a0e9ef67b8f891f3d9",
          "message": "Merge pull request #31 from wiggels/release-plz-2026-12-15T04-46-59Z\n\nchore: release v0.6.4",
          "timestamp": "2026-12-14T22:50:06-06:00",
          "tree_id": "695cab418b7ae383deb018433b0f6d5b25345fd5",
          "url": "https://github.com/wiggels/blockdev/commit/f75f4e0745cc78ea05e132a0e9ef67b8f891f3d9"
        },
        "date": 1797310335189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "walk/disks/16",
            "value": 11.9594,
            "range": "± 0.6777",
            "unit": "x calib/syscall",
            "extra": "raw 1,009,328 ns/iter, calib/syscall 84,396 ns/iter on this runner"
          },
          {
            "name": "walk/disks/256",
            "value": 188.5376,
            "range": "± 9.3012",
            "unit": "x calib/syscall",
            "extra": "raw 15,911,818 ns/iter, calib/syscall 84,396 ns/iter on this runner"
          },
          {
            "name": "filters/system_256",
            "value": 0.0709,
            "range": "± 0.0035",
            "unit": "x calib/cpu",
            "extra": "raw 5,830 ns/iter, calib/cpu 82,233 ns/iter on this runner"
          },
          {
            "name": "filters/find_by_name_miss_256",
            "value": 0.002,
            "range": "± 0.0001",
            "unit": "x calib/cpu",
            "extra": "raw 167 ns/iter, calib/cpu 82,233 ns/iter on this runner"
          },
          {
            "name": "filters/find_anywhere_miss_256",
            "value": 0.0277,
            "range": "± 0.0021",
            "unit": "x calib/cpu",
            "extra": "raw 2,280 ns/iter, calib/cpu 82,233 ns/iter on this runner"
          },
          {
            "name": "live/get_devices",
            "value": 7.0343,
            "range": "± 0.4269",
            "unit": "x calib/syscall",
            "extra": "raw 593,669 ns/iter, calib/syscall 84,396 ns/iter on this runner"
          },
          {
            "name": "live/lsblk_spawn_reference",
            "value": 32.6228,
            "range": "± 1.6186",
            "unit": "x calib/syscall",
            "extra": "raw 2,753,232 ns/iter, calib/syscall 84,396 ns/iter on this runner"
          }
        ]
      }
    ]
  }
}