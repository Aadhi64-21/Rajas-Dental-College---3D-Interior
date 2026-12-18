var APP_DATA = {
  "scenes": [
    {
      "id": "0-reception",
      "name": "Reception",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.12949693769938975,
          "pitch": 0.05831852067752408,
          "rotation": 0,
          "target": "16-er-waiting"
        },
        {
          "yaw": -0.5815664079933676,
          "pitch": 0.017032808509274133,
          "rotation": 0,
          "target": "1-mrd"
        },
        {
          "yaw": 3.116113363273093,
          "pitch": 0.18342269691359903,
          "rotation": 3.141592653589793,
          "target": "2-waiting-01"
        },
        {
          "yaw": 3.1126607291326476,
          "pitch": 0.07052943509246212,
          "rotation": 3.141592653589793,
          "target": "3-waiting-02"
        },
        {
          "yaw": -3.046272056174132,
          "pitch": 0.0522139879485195,
          "rotation": 0,
          "target": "4-op"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-mrd",
      "name": "MRD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.05151682373980471,
          "pitch": 0.09915092940026504,
          "rotation": 0,
          "target": "16-er-waiting"
        },
        {
          "yaw": -2.870563430504806,
          "pitch": 0.17073522110595718,
          "rotation": 0,
          "target": "0-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-waiting-01",
      "name": "Waiting 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0448821100010246,
          "pitch": 0.007802802761425198,
          "rotation": 0,
          "target": "16-er-waiting"
        },
        {
          "yaw": -0.23017250733693295,
          "pitch": -0.02091024119380336,
          "rotation": 0,
          "target": "1-mrd"
        },
        {
          "yaw": 0.05851445864721505,
          "pitch": 0.14708167784494108,
          "rotation": 9.42477796076938,
          "target": "0-reception"
        },
        {
          "yaw": -0.663390089176227,
          "pitch": 0.0552695386302009,
          "rotation": 0,
          "target": "5-op-02"
        },
        {
          "yaw": -2.9263195179292634,
          "pitch": 0.05690771218086965,
          "rotation": 0,
          "target": "4-op"
        },
        {
          "yaw": 3.095223744790199,
          "pitch": 0.21081287941028748,
          "rotation": 3.141592653589793,
          "target": "3-waiting-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-waiting-02",
      "name": "Waiting 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.303276374670066,
          "pitch": 0.030815745219200608,
          "rotation": 0,
          "target": "8-doctors-lounge"
        },
        {
          "yaw": -2.612882086527401,
          "pitch": 0.14207241059068743,
          "rotation": 0,
          "target": "4-op"
        },
        {
          "yaw": -1.830390572033414,
          "pitch": 0.09664629663628688,
          "rotation": 5.497787143782138,
          "target": "6-op-03"
        },
        {
          "yaw": 0.050192997444815646,
          "pitch": 0.06364889065740797,
          "rotation": 3.141592653589793,
          "target": "0-reception"
        },
        {
          "yaw": 0.04192901200873145,
          "pitch": 0.24730952931120953,
          "rotation": 3.141592653589793,
          "target": "2-waiting-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-op",
      "name": "OP",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "5-op-02",
      "name": "OP 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "6-op-03",
      "name": "OP 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "7-pharmacy",
      "name": "Pharmacy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "8-doctors-lounge",
      "name": "Doctors Lounge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "9-clean-corridor",
      "name": "Clean Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.34666260742251964,
          "pitch": 0.08974885485064377,
          "rotation": 1.5707963267948966,
          "target": "13-dirty-corridor"
        },
        {
          "yaw": -0.257751763417545,
          "pitch": 0.08851343004322132,
          "rotation": 4.71238898038469,
          "target": "10-sterile-area"
        },
        {
          "yaw": -3.0057861536536254,
          "pitch": 0.12957515656991703,
          "rotation": 0,
          "target": "15-er-registration"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-sterile-area",
      "name": "Sterile Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9607124711718775,
          "pitch": 0.19943267570120504,
          "rotation": 0,
          "target": "12-doctors-change"
        },
        {
          "yaw": -0.6198445174083336,
          "pitch": 0.2209824855104383,
          "rotation": 0,
          "target": "11-minor-ot"
        },
        {
          "yaw": -2.430359060147767,
          "pitch": 0.3590367008058646,
          "rotation": 0,
          "target": "9-clean-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-minor-ot",
      "name": "Minor OT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.0688779467143794,
          "pitch": 0.14369380690471623,
          "rotation": 0,
          "target": "10-sterile-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-doctors-change",
      "name": "Doctors Change",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9530060484379987,
          "pitch": 0.28379726478586775,
          "rotation": 0,
          "target": "10-sterile-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-dirty-corridor",
      "name": "Dirty Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "14-accessible-toilet",
      "name": "Accessible Toilet",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "15-er-registration",
      "name": "ER Registration",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.1809446868374387,
          "pitch": 0.08730948386516069,
          "rotation": 6.283185307179586,
          "target": "9-clean-corridor"
        },
        {
          "yaw": -2.5839939087622703,
          "pitch": 0.06881921032372418,
          "rotation": 0,
          "target": "0-reception"
        },
        {
          "yaw": 0.031630070320945336,
          "pitch": 0.015225576813293173,
          "rotation": 0,
          "target": "21-pharmacy"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-er-waiting",
      "name": "ER Waiting",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.044882121154397936,
          "pitch": 0.10688176757544099,
          "rotation": 0,
          "target": "15-er-registration"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-emergency-treatment",
      "name": "Emergency Treatment",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9467599049799436,
          "pitch": 0.1947220544719528,
          "rotation": 0,
          "target": "20-icu-clean-corridor"
        },
        {
          "yaw": -0.0062697028206351035,
          "pitch": 0.14672089334710137,
          "rotation": 0,
          "target": "9-clean-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-icu",
      "name": "ICU",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.05072692111070154,
          "pitch": 0.08946944382763355,
          "rotation": 0,
          "target": "19-icu"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-icu",
      "name": "ICU",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9526434051444985,
          "pitch": 0.2925113758106601,
          "rotation": 3.141592653589793,
          "target": "18-icu"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-icu-clean-corridor",
      "name": "ICU Clean Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.5453982729859437,
          "pitch": 0.21985730935062264,
          "rotation": 0,
          "target": "18-icu"
        },
        {
          "yaw": -0.29297969036804616,
          "pitch": 0.11297666040533016,
          "rotation": 5.497787143782138,
          "target": "17-emergency-treatment"
        },
        {
          "yaw": -2.3938893966010344,
          "pitch": 0.16450371553204768,
          "rotation": 1.5707963267948966,
          "target": "21-pharmacy"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-pharmacy",
      "name": "Pharmacy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.08376993332216287,
          "pitch": 0.023346071956265035,
          "rotation": 0,
          "target": "20-icu-clean-corridor"
        },
        {
          "yaw": -2.8250632598907295,
          "pitch": 0.14003651900229563,
          "rotation": 0,
          "target": "15-er-registration"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Rajas Dental college",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
