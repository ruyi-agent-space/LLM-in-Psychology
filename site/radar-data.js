window.RADAR_DATA = {
  "lastAttemptAt": "2026-12-20T11:40:35Z",
  "dailyUpdatedAt": "2026-12-20T11:40:35Z",
  "weeklyUpdatedAt": "2026-12-15T00:38:49Z",
  "status": {
    "state": "ok",
    "message": "公开元数据刷新成功；精选综述独立维护。",
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "ok",
        "count": 298,
        "lastAttemptAt": "2026-12-20T11:40:35Z"
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "lastAttemptAt": "2026-12-20T11:40:35Z"
      }
    ]
  },
  "daily": [
    {
      "id": "arxiv:2612.28948",
      "title": "Omni-PsyBench: Benchmarking Counseling Competence of Text and Speech Language Models over Multi-Session Counseling",
      "url": "https://arxiv.org/abs/2612.28948v1",
      "publishedAt": "2026-12-17T15:38:24Z",
      "recordPublishedAt": "2026-12-17T15:38:24Z",
      "updatedAt": "2026-12-17T15:38:24Z",
      "type": "preprint",
      "source": "arXiv",
      "theme": "clinical",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "arxiv:2612.28948",
          "source": "arXiv",
          "url": "https://arxiv.org/abs/2612.28948v1",
          "publishedAt": "2026-12-17T15:38:24Z",
          "type": "preprint"
        }
      ],
      "matchedSignals": [
        "LLM-primary:title",
        "clinical:counseling"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    },
    {
      "id": "epmc:MED:43211418",
      "title": "Effects of generative AI modalities on nursing students' learning outcomes: A systematic review and meta-analysis of randomized controlled trials.",
      "url": "https://doi.org/10.1016/j.nedt.2026.107562",
      "publishedAt": "2026-12-16T00:00:00Z",
      "recordPublishedAt": "2026-12-16",
      "updatedAt": null,
      "type": "paper",
      "source": "Europe PMC",
      "theme": "education",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "epmc:MED:43211418",
          "source": "Europe PMC",
          "url": "https://doi.org/10.1016/j.nedt.2026.107562",
          "publishedAt": "2026-12-16",
          "type": "paper"
        }
      ],
      "matchedSignals": [
        "LLM-primary:title",
        "education:educati",
        "education:learning outcome",
        "education:pedagog",
        "education:student"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    },
    {
      "id": "epmc:PPR:PPR1398163",
      "title": "A Hypothetical Three-Stage Model of Sensory Augmentation Learning: Qualitative Evidence from a Six-Week feelSpace Belt Training",
      "url": "https://doi.org/10.12688/f1000research.194397.1",
      "publishedAt": "2026-12-19T00:00:00Z",
      "recordPublishedAt": "2026-12-19",
      "updatedAt": null,
      "type": "preprint",
      "source": "Europe PMC",
      "theme": "methods",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "epmc:PPR:PPR1398163",
          "source": "Europe PMC",
          "url": "https://doi.org/10.12688/f1000research.194397.1",
          "publishedAt": "2026-12-19",
          "type": "preprint"
        }
      ],
      "matchedSignals": [
        "LLM-primary:abstract>=2",
        "methods:qualitative"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    }
  ],
  "weekly": [
    {
      "id": "simulation",
      "title": "认知与社会行为 · Cognition & social behavior",
      "question": "如何检验认知测量、社会行为研究与人类模拟的外部效度？",
      "signal": "过去 7 天检索样本 16 条；仅在五个预设方向中按数量排序。",
      "count": 16,
      "sourceIds": [
        "epmc:MED:43165612",
        "epmc:MED:43165806",
        "epmc:MED:43171535",
        "epmc:MED:43172082",
        "epmc:MED:43180420",
        "epmc:PMC:PMC13856186",
        "arxiv:2612.12637",
        "arxiv:2612.13085",
        "arxiv:2612.13889",
        "arxiv:2612.14747",
        "arxiv:2612.15388",
        "arxiv:2612.16212",
        "arxiv:2612.17326",
        "epmc:PPR:PPR1388225",
        "epmc:PPR:PPR1388455",
        "epmc:PPR:PPR1389241"
      ],
      "papers": [
        {
          "id": "epmc:MED:43165612",
          "title": "Perceived Workload During Review of a Series of Written Nursing Notes and a Corresponding Clinical Trajectory Visual Display Among Critical Care Nurses: Exploratory Fixed-Order Within-Participant Pilot Study.",
          "url": "https://doi.org/10.2196/102954",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:decision-making"
          ]
        },
        {
          "id": "epmc:MED:43165806",
          "title": "Use of Large Language Models by Clinicians in the Department of Medicine at a Large Academic Medical Center: Cross-Sectional Survey.",
          "url": "https://doi.org/10.2196/101838",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:MED:43171535",
          "title": "Feasibility of Large Language Models for Suggesting Neurosurgical Approaches Under Structured Vignette Conditions: Multimodal, Multimodel Evaluation Study.",
          "url": "https://doi.org/10.2196/104656",
          "publishedAt": "2026-12-11T00:00:00Z",
          "recordPublishedAt": "2026-12-11",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:MED:43172082",
          "title": "Large Language Models in Radiation Oncology: A Workflow-Centered Narrative Review.",
          "url": "https://doi.org/10.1016/j.semradonc.2026.151072",
          "publishedAt": "2026-12-11T00:00:00Z",
          "recordPublishedAt": "2026-12-11",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:MED:43180420",
          "title": "Effects of non-ocular patient factors on large language model recommendations for retinal conditions.",
          "url": "https://doi.org/10.1038/s41433-026-05080-1",
          "publishedAt": "2026-12-12T00:00:00Z",
          "recordPublishedAt": "2026-12-12",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PMC:PMC13856186",
          "title": "Development and validation of a generative AI readiness scale for K-12 teachers: knowledge, beliefs, practice and the regulation of cognitive offloading",
          "url": "https://europepmc.org/article/PMC/PMC13856186",
          "publishedAt": "2026-12-12T00:00:00Z",
          "recordPublishedAt": "2026-12-12",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.12637",
          "title": "Mechanism-Aware Cognitive Recalibration for Cold-Start Cognitive Diagnosis",
          "url": "https://arxiv.org/abs/2612.12637v1",
          "publishedAt": "2026-12-08T07:33:40Z",
          "recordPublishedAt": "2026-12-08T07:33:40Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.13085",
          "title": "WebLinker: State-Transition Graph Guided Trajectory Synthesis for Autonomous Web Agents",
          "url": "https://arxiv.org/abs/2612.13085v1",
          "publishedAt": "2026-12-08T12:37:51Z",
          "recordPublishedAt": "2026-12-08T12:37:51Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.13889",
          "title": "Reflections of Human Mathematical Cognition in NLP Corpora and Large Language Models",
          "url": "https://arxiv.org/abs/2612.13889v1",
          "publishedAt": "2026-12-08T19:17:20Z",
          "recordPublishedAt": "2026-12-08T19:17:20Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.14747",
          "title": "From Software Engineer to Vibe Coder: How LLMs are Redefining Computer Programming",
          "url": "https://arxiv.org/abs/2612.14747v1",
          "publishedAt": "2026-12-09T10:36:33Z",
          "recordPublishedAt": "2026-12-09T10:36:33Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.15388",
          "title": "cognition: Neurosymbolic Foundation for Trustworthy Autonomous Agents",
          "url": "https://arxiv.org/abs/2612.15388v1",
          "publishedAt": "2026-12-09T17:57:29Z",
          "recordPublishedAt": "2026-12-09T17:57:29Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.16212",
          "title": "IRSTD-Agent: From Visual Perception to Interactive Cognition of Infrared Small Targets",
          "url": "https://arxiv.org/abs/2612.16212v1",
          "publishedAt": "2026-12-10T06:34:49Z",
          "recordPublishedAt": "2026-12-10T06:34:49Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.17326",
          "title": "Cognitive Zeitgeist: Interactive Framework to map how Tools impact Humans",
          "url": "https://arxiv.org/abs/2612.17326v1",
          "publishedAt": "2026-12-10T18:58:48Z",
          "recordPublishedAt": "2026-12-10T18:58:48Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1388225",
          "title": "Generative AI Literacy, Cognitive Offloading, Epistemic Vigilance, and Situational Academic Ethics Among University Students in an Ethnic Autonomous Prefecture of China: A Cross-Sectional Survey",
          "url": "https://doi.org/10.20944/preprints202612.0992.v1",
          "publishedAt": "2026-12-09T00:00:00Z",
          "recordPublishedAt": "2026-12-09",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1388455",
          "title": "Simple use of small and medium sized local LLMs for Q-matrix generation",
          "url": "https://doi.org/10.21203/rs.3.rs-11088556/v2",
          "publishedAt": "2026-12-09T00:00:00Z",
          "recordPublishedAt": "2026-12-09",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1389241",
          "title": "Vibe Coding in the Age of Generative AI: Opportunities, Challenges, and Implications for Software Engineering and Computing Education",
          "url": "https://doi.org/10.20944/preprints202612.1098.v1",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:decision-making"
          ]
        }
      ]
    },
    {
      "id": "methods",
      "title": "质性方法与可复现性 · Qualitative methods & reproducibility",
      "question": "如何审计质性编码、数据泄漏和复现流程？",
      "signal": "过去 7 天检索样本 8 条；仅在五个预设方向中按数量排序。",
      "count": 8,
      "sourceIds": [
        "epmc:MED:43158108",
        "epmc:MED:43159721",
        "epmc:MED:43165731",
        "epmc:MED:43165859",
        "epmc:MED:43165865",
        "arxiv:2612.16916",
        "epmc:PPR:PPR1389286",
        "epmc:PPR:PPR1389675"
      ],
      "papers": [
        {
          "id": "epmc:MED:43158108",
          "title": "Clinical evaluation of Google NotebookLM for atlas-assisted pediatric bone age assessment.",
          "url": "https://doi.org/10.1515/jpem-2026-0517",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "methods:reproducib"
          ]
        },
        {
          "id": "epmc:MED:43159721",
          "title": "Evaluating Large Language Models for Qualitative Analysis in Medical and Health Research: Scoping Review.",
          "url": "https://doi.org/10.2196/101753",
          "publishedAt": "2026-12-09T00:00:00Z",
          "recordPublishedAt": "2026-12-09",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        },
        {
          "id": "epmc:MED:43165731",
          "title": "Acceptance of Generative AI Tools in a Public Health Technology Assessment Agency: Exploratory Mixed Methods Pilot Study.",
          "url": "https://doi.org/10.2196/99884",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        },
        {
          "id": "epmc:MED:43165859",
          "title": "Eliciting Community Voice in Generative AI Conversational Agent Design for Parent-Child Interaction Therapy Among Low-Income Hispanic Caregivers: Focus Group Study.",
          "url": "https://doi.org/10.2196/105131",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        },
        {
          "id": "epmc:MED:43165865",
          "title": "Rating the Quality of Intraoperative Surgical Feedback With a Multi-Instance Large Language Model Framework: Development and Validation Study.",
          "url": "https://doi.org/10.2196/94741",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        },
        {
          "id": "arxiv:2612.16916",
          "title": "Benchmarking Discriminative Fine-Tuning vs. Generative In-Context Prompting for Nepali Named Entity Recognition on the EverestNER Corpus",
          "url": "https://arxiv.org/abs/2612.16916v1",
          "publishedAt": "2026-12-10T15:20:41Z",
          "recordPublishedAt": "2026-12-10T15:20:41Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "methods:qualitative"
          ]
        },
        {
          "id": "epmc:PPR:PPR1389286",
          "title": "Prompt Engineering for Large Language Models in Medicine: A Methodological Framework for Design, Evaluation, and Reproducibility",
          "url": "https://doi.org/10.20944/preprints202612.1058.v1",
          "publishedAt": "2026-12-09T00:00:00Z",
          "recordPublishedAt": "2026-12-09",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:reproducib"
          ]
        },
        {
          "id": "epmc:PPR:PPR1389675",
          "title": "Measuring concepts with AI: an inductive approach to LLM-assisted text analysis and an illustrative example",
          "url": "https://doi.org/10.21203/rs.3.rs-12058414/v1",
          "publishedAt": "2026-12-10T00:00:00Z",
          "recordPublishedAt": "2026-12-10",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        }
      ]
    },
    {
      "id": "education",
      "title": "教育与发展 · Education & development",
      "question": "学习与发展结果如何在真实环境中验证？",
      "signal": "过去 7 天检索样本 2 条；仅在五个预设方向中按数量排序。",
      "count": 2,
      "sourceIds": [
        "epmc:MED:43179809",
        "arxiv:2612.14193"
      ],
      "papers": [
        {
          "id": "epmc:MED:43179809",
          "title": "ChatGPT-supported academic writing among English majors: Measured writing outcomes and reported self-regulatory and critical-engagement experiences.",
          "url": "https://doi.org/10.1016/j.actpsy.2026.108315",
          "publishedAt": "2026-12-12T00:00:00Z",
          "recordPublishedAt": "2026-12-12",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "education:student"
          ]
        },
        {
          "id": "arxiv:2612.14193",
          "title": "Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement",
          "url": "https://arxiv.org/abs/2612.14193v1",
          "publishedAt": "2026-12-09T02:22:30Z",
          "recordPublishedAt": "2026-12-09T02:22:30Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "education:educati",
            "education:pedagog",
            "education:student",
            "education:tutor"
          ]
        }
      ]
    },
    {
      "id": "clinical",
      "title": "临床与心理健康 · Clinical & mental health",
      "question": "如何验证心理支持的安全性与真实临床效益？",
      "signal": "过去 7 天检索样本 1 条；仅在五个预设方向中按数量排序。",
      "count": 1,
      "sourceIds": [
        "epmc:MED:43160271"
      ],
      "papers": [
        {
          "id": "epmc:MED:43160271",
          "title": "[Artificial Intelligence in Psychotherapy: Challenges and Opportunities of Large Language Models (LLMs) for Psychological Practice].",
          "url": "https://doi.org/10.1055/a-2970-6914",
          "publishedAt": "2026-12-09T00:00:00Z",
          "recordPublishedAt": "2026-12-09",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:anxiety",
            "clinical:depressi",
            "clinical:mental health",
            "clinical:psychotherap"
          ]
        }
      ]
    },
    {
      "id": "measurement",
      "title": "心理测量 · Psychometrics",
      "question": "量表、人格与偏差测量是否具有构念效度？",
      "signal": "过去 7 天检索样本 0 条；仅在五个预设方向中按数量排序。",
      "count": 0,
      "sourceIds": [],
      "papers": []
    }
  ],
  "methodology": [
    "公开元数据样本：Europe PMC最多300条，arXiv最多200条；记录查询、条数上限及达到上限的状态；数据库覆盖有偏差，不是穷尽检索。",
    "LLM需在标题出现或摘要至少提及两次；教育主题另需元认知、学习结局等心理过程信号；认知/社会行为不自动等同于人类模拟。保留匹配词供审查。",
    "先按DOI、规范化标题或来源ID合并已检索版本，再取样本内最早已知日期；无法保证找全作品的旧版本。日报窗口90天，周报7天；缺失或未来日期排除。",
    "每日3条按90−样本内最早已知发表年龄+标题主题信号排序，优先方向多样性。分数不是质量、影响力或疗效。",
    "周报每周一更新，并在筛选规则变化时重算；五个预设方向按样本数排序，保留逐篇标题、链接、日期和匹配信号。零值不代表没有研究，不能称全领域前五。",
    "单源失败可更新足量候选，但标明覆盖不完整；全部失败或不足3条保留旧日报与日期。HTTP429停止即时重试并冷却24小时。",
    "来源全部可用只表示配置来源请求成功，不等于全领域完整覆盖。人工综述、挑战和图谱独立维护，自动任务不改写结论。"
  ],
  "dailyCoverage": "complete",
  "lastCompleteDailyAt": "2026-12-20T11:40:35Z",
  "weeklyCoverage": "complete",
  "lastCompleteWeeklyAt": "2026-12-15T00:38:49Z",
  "screeningVersion": "1.1.0",
  "attemptCoverage": {
    "recordsFetched": 498,
    "deduplicatedRecords": 496,
    "eligibleRecords": 92,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "ok",
        "count": 298,
        "limitReached": false
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "limitReached": true
      }
    ],
    "dateBasis": "earliest retrieved version; earlier unobserved versions may exist",
    "windowStart": "2026-09-21T11:40:35Z",
    "windowEnd": "2026-12-20T11:40:35Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "dailyPolicyVersion": "1.1.0",
  "dailySample": {
    "recordsFetched": 498,
    "deduplicatedRecords": 496,
    "eligibleRecords": 92,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "ok",
        "count": 298,
        "limitReached": false
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "limitReached": true
      }
    ],
    "dateBasis": "earliest retrieved version; earlier unobserved versions may exist",
    "windowStart": "2026-09-21T11:40:35Z",
    "windowEnd": "2026-12-20T11:40:35Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "weeklySample": {
    "recordsFetched": 500,
    "deduplicatedRecords": 500,
    "eligibleRecords": 88,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "ok",
        "count": 300,
        "limitReached": true
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "limitReached": true
      }
    ],
    "dateBasis": "earliest retrieved version; earlier unobserved versions may exist",
    "windowStart": "2026-12-08T00:38:49Z",
    "windowEnd": "2026-12-15T00:38:49Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    },
    "weeklyRecords": 27
  },
  "weeklyPolicyVersion": "1.1.0"
};
