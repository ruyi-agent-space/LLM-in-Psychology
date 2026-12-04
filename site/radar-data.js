window.RADAR_DATA = {
  "lastAttemptAt": "2026-12-04T14:21:49Z",
  "dailyUpdatedAt": "2026-12-04T14:21:49Z",
  "weeklyUpdatedAt": "2026-11-30T18:27:17Z",
  "status": {
    "state": "ok",
    "message": "公开元数据刷新成功；精选综述独立维护。",
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "ok",
        "count": 300,
        "lastAttemptAt": "2026-12-04T14:21:49Z"
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "lastAttemptAt": "2026-12-04T14:21:49Z"
      }
    ]
  },
  "daily": [
    {
      "id": "arxiv:2612.04775",
      "title": "PsyCogSim: Creating and Evaluating Psychiatry Interview Transcript Generation using Cognitive Model based Synthetic Patient Simulation",
      "url": "https://arxiv.org/abs/2612.04775v1",
      "publishedAt": "2026-12-03T00:52:02Z",
      "recordPublishedAt": "2026-12-03T00:52:02Z",
      "updatedAt": "2026-12-03T00:52:02Z",
      "type": "preprint",
      "source": "arXiv",
      "theme": "clinical",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "arxiv:2612.04775",
          "source": "arXiv",
          "url": "https://arxiv.org/abs/2612.04775v1",
          "publishedAt": "2026-12-03T00:52:02Z",
          "type": "preprint"
        }
      ],
      "matchedSignals": [
        "LLM-primary:abstract>=2",
        "clinical:psychiatr",
        "clinical:psychotherap"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    },
    {
      "id": "epmc:PMC:PMC13824374",
      "title": "Making learning visible in the age of generative AI: reported assessment practices for cognitive engagement and self-regulated learning, and the development and external appraisal of a higher education assessment framework",
      "url": "https://europepmc.org/article/PMC/PMC13824374",
      "publishedAt": "2026-12-03T00:00:00Z",
      "recordPublishedAt": "2026-12-03",
      "updatedAt": null,
      "type": "paper",
      "source": "Europe PMC",
      "theme": "simulation",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "epmc:PMC:PMC13824374",
          "source": "Europe PMC",
          "url": "https://europepmc.org/article/PMC/PMC13824374",
          "publishedAt": "2026-12-03",
          "type": "paper"
        }
      ],
      "matchedSignals": [
        "LLM-primary:title",
        "simulation:cogniti"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    },
    {
      "id": "epmc:PMC:PMC13825132",
      "title": "AI usage, large language model dependence, and critical thinking among university students: the mediating roles of metacognitive awareness and AI literacy",
      "url": "https://europepmc.org/article/PMC/PMC13825132",
      "publishedAt": "2026-12-03T00:00:00Z",
      "recordPublishedAt": "2026-12-03",
      "updatedAt": null,
      "type": "paper",
      "source": "Europe PMC",
      "theme": "education",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "epmc:PMC:PMC13825132",
          "source": "Europe PMC",
          "url": "https://europepmc.org/article/PMC/PMC13825132",
          "publishedAt": "2026-12-03",
          "type": "paper"
        }
      ],
      "matchedSignals": [
        "LLM-primary:title",
        "education:student"
      ],
      "reason": "公开元数据筛选：LLM为主要主题，并匹配心理学过程/任务；按样本内最早已知日期与标题相关信号排序，优先方向多样性。",
      "caution": "仅元数据筛选，不是质量评审；预印本可能未经同行评审，临床结论需独立验证。"
    }
  ],
  "weekly": [
    {
      "id": "clinical",
      "title": "临床与心理健康 · Clinical & mental health",
      "question": "如何验证心理支持的安全性与真实临床效益？",
      "signal": "过去 7 天检索样本 11 条；仅在五个预设方向中按数量排序。",
      "count": 11,
      "sourceIds": [
        "epmc:MED:43073188",
        "epmc:MED:43079887",
        "epmc:MED:43097719",
        "epmc:MED:43101956",
        "epmc:MED:43102132",
        "epmc:MED:43106311",
        "arxiv:2611.33263",
        "arxiv:2611.33727",
        "arxiv:2611.35227",
        "arxiv:2611.36170",
        "epmc:PPR:PPR1378004"
      ],
      "papers": [
        {
          "id": "epmc:MED:43073188",
          "title": "When Patients Speak More to Machines: Active Ingredients, Mechanisms, and Limitations of Mental Health Support from Large Language Models.",
          "url": "https://doi.org/10.1192/j.eurpsy.2026.12280",
          "publishedAt": "2026-11-24T00:00:00Z",
          "recordPublishedAt": "2026-11-24",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:mental health"
          ]
        },
        {
          "id": "epmc:MED:43079887",
          "title": "Reading Between the Lines: Artificial Intelligence as an Amplifier of Narrative Assessment in Psychological Research and Practice.",
          "url": "https://doi.org/10.1177/10731911261506906",
          "publishedAt": "2026-11-24T00:00:00Z",
          "recordPublishedAt": "2026-11-24",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "clinical:mental health",
            "clinical:psychotherap"
          ]
        },
        {
          "id": "epmc:MED:43097719",
          "title": "Generative AI Chatbot Responses to Suicide and Self-Harm: Systematic Review.",
          "url": "https://doi.org/10.2196/103517",
          "publishedAt": "2026-11-26T00:00:00Z",
          "recordPublishedAt": "2026-11-26",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:mental health",
            "clinical:suicid"
          ]
        },
        {
          "id": "epmc:MED:43101956",
          "title": "Chatbot assessment reporting tool-guided expert evaluation of ChatGPT and Gemini responses to frequently asked patient questions on infertility.",
          "url": "https://doi.org/10.1002/ijgo.71496",
          "publishedAt": "2026-11-27T00:00:00Z",
          "recordPublishedAt": "2026-11-27",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:counseling"
          ]
        },
        {
          "id": "epmc:MED:43102132",
          "title": "'Talking to the Moon': Adolescents' Experiences of Generative AI for Mental Health in a Non-Western Context.",
          "url": "https://doi.org/10.1192/j.eurpsy.2026.12290",
          "publishedAt": "2026-11-27T00:00:00Z",
          "recordPublishedAt": "2026-11-27",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:mental health"
          ]
        },
        {
          "id": "epmc:MED:43106311",
          "title": "Performance of large language models in reporting pre- and postoperative concerns of cochlear implant patients and their relatives: a comparative study.",
          "url": "https://doi.org/10.1007/s00405-026-10854-0",
          "publishedAt": "2026-11-28T00:00:00Z",
          "recordPublishedAt": "2026-11-28",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:counselling"
          ]
        },
        {
          "id": "arxiv:2611.33263",
          "title": "What, Who, and When: Structured Harm Assessment for Mental Health Safety via Short Reasoning",
          "url": "https://arxiv.org/abs/2611.33263v1",
          "publishedAt": "2026-11-24T18:12:21Z",
          "recordPublishedAt": "2026-11-24T18:12:21Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "clinical:mental health"
          ]
        },
        {
          "id": "arxiv:2611.33727",
          "title": "Knocking on Minds Door; A Mixed-Methods Field Study of a Voice LLM Companion in Older Adults Daily Lives",
          "url": "https://arxiv.org/abs/2611.33727v1",
          "publishedAt": "2026-11-25T03:45:51Z",
          "recordPublishedAt": "2026-11-25T03:45:51Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:depressi"
          ]
        },
        {
          "id": "arxiv:2611.35227",
          "title": "\"Please Reach Out\": Evaluating LLM Referrals to Professional Support After Mental Health Disclosures",
          "url": "https://arxiv.org/abs/2611.35227v1",
          "publishedAt": "2026-11-25T21:07:39Z",
          "recordPublishedAt": "2026-11-25T21:07:39Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:anxiety",
            "clinical:depressi",
            "clinical:mental health",
            "clinical:suicid"
          ]
        },
        {
          "id": "arxiv:2611.36170",
          "title": "SBERT-InterpEVAL: A Semantic Evaluation Framework for Large Language Models in Fine-Grained Mental Health Topic Classification",
          "url": "https://arxiv.org/abs/2611.36170v1",
          "publishedAt": "2026-11-26T14:36:30Z",
          "recordPublishedAt": "2026-11-26T14:36:30Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:anxiety",
            "clinical:depressi",
            "clinical:mental health"
          ]
        },
        {
          "id": "epmc:PPR:PPR1378004",
          "title": "FACET: Criterion-level face-validity of 32,535 mouse genotypes across five DSM-5-TR psychiatric disorders",
          "url": "https://doi.org/10.64898/2026.11.21.768352",
          "publishedAt": "2026-11-25T00:00:00Z",
          "recordPublishedAt": "2026-11-25",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "clinical:depressi",
            "clinical:psychiatr"
          ]
        }
      ]
    },
    {
      "id": "simulation",
      "title": "认知与社会行为 · Cognition & social behavior",
      "question": "如何检验认知测量、社会行为研究与人类模拟的外部效度？",
      "signal": "过去 7 天检索样本 10 条；仅在五个预设方向中按数量排序。",
      "count": 10,
      "sourceIds": [
        "epmc:MED:43077668",
        "epmc:MED:43086468",
        "arxiv:2611.31573",
        "arxiv:2611.31851",
        "arxiv:2611.33563",
        "arxiv:2611.35608",
        "arxiv:2611.36967",
        "epmc:PPR:PPR1376258",
        "epmc:PPR:PPR1377144",
        "epmc:PPR:PPR1380711"
      ],
      "papers": [
        {
          "id": "epmc:MED:43077668",
          "title": "Design Preferences for a Digital Advance Care Planning Tool to Support People Living With Dementia: International Stakeholder Survey and Mixed Methods Analysis.",
          "url": "https://doi.org/10.2196/93323",
          "publishedAt": "2026-11-24T00:00:00Z",
          "recordPublishedAt": "2026-11-24",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:decision-making"
          ]
        },
        {
          "id": "epmc:MED:43086468",
          "title": "Do generative AI chatbots align with high-level evidence in dentistry? A comparison with Cochrane systematic reviews.",
          "url": "https://doi.org/10.1038/s41432-026-01287-z",
          "publishedAt": "2026-11-26T00:00:00Z",
          "recordPublishedAt": "2026-11-26",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:decision-making"
          ]
        },
        {
          "id": "arxiv:2611.31573",
          "title": "The Paradox of Agency-Preserving AI: Negotiating Learner Agency in Layered Human-AI Interactions",
          "url": "https://arxiv.org/abs/2611.31573v1",
          "publishedAt": "2026-11-23T21:15:09Z",
          "recordPublishedAt": "2026-11-23T21:15:09Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2611.31851",
          "title": "Modeling Event-Conditioned Emotional Expression Response with LLM Agents in a Synthetic Social Simulation",
          "url": "https://arxiv.org/abs/2611.31851v1",
          "publishedAt": "2026-11-24T02:49:21Z",
          "recordPublishedAt": "2026-11-24T02:49:21Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:decision-making",
            "simulation:human behavio",
            "simulation:social simulat"
          ]
        },
        {
          "id": "arxiv:2611.33563",
          "title": "FIG-MAC: A Fine-grained Inspiration Graph Empowered Multi-Agent Collaboration for Automated Scientific Hypothesis Generation",
          "url": "https://arxiv.org/abs/2611.33563v1",
          "publishedAt": "2026-11-25T00:25:29Z",
          "recordPublishedAt": "2026-11-25T00:25:29Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2611.35608",
          "title": "Automated Grading of Handwritten Assessments with Multimodal Large Language Models: Methodology and Empirical Evaluation",
          "url": "https://arxiv.org/abs/2611.35608v1",
          "publishedAt": "2026-11-26T06:18:42Z",
          "recordPublishedAt": "2026-11-26T06:18:42Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2611.36967",
          "title": "Which Link Should I Look At First?: Automated Link Ranking in Code Reviews",
          "url": "https://arxiv.org/abs/2611.36967v1",
          "publishedAt": "2026-11-27T06:31:24Z",
          "recordPublishedAt": "2026-11-27T06:31:24Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1376258",
          "title": "Short-Term Efficiency, Long-Term Cognitive Cost? A Systematic Literature Review of Large Language Model Use in Professional Work",
          "url": "https://doi.org/10.21203/rs.3.rs-11845791/v1",
          "publishedAt": "2026-11-24T00:00:00Z",
          "recordPublishedAt": "2026-11-24",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1377144",
          "title": "Uneven Generative AI Exposure and Skill Premiums in New Job Opportunities: Early Evidence from Beijing",
          "url": "https://doi.org/10.21203/rs.3.rs-11606065/v1",
          "publishedAt": "2026-11-25T00:00:00Z",
          "recordPublishedAt": "2026-11-25",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "epmc:PPR:PPR1380711",
          "title": "Intelligence and Consciousness in Artificial Intelligence: Foundations and Extensions of an Interdisciplinary Science of Knowledge",
          "url": "https://doi.org/10.31234/osf.io/v2n47",
          "publishedAt": "2026-11-29T00:00:00Z",
          "recordPublishedAt": "2026-11-29",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        }
      ]
    },
    {
      "id": "measurement",
      "title": "心理测量 · Psychometrics",
      "question": "量表、人格与偏差测量是否具有构念效度？",
      "signal": "过去 7 天检索样本 4 条；仅在五个预设方向中按数量排序。",
      "count": 4,
      "sourceIds": [
        "arxiv:2611.35882",
        "arxiv:2611.37352",
        "epmc:PPR:PPR1380097",
        "epmc:PPR:PPR1380122"
      ],
      "papers": [
        {
          "id": "arxiv:2611.35882",
          "title": "Beyond Persona Prompting: Latent-Conditioned Language Models as Psychometrically Valid Synthetic Respondents",
          "url": "https://arxiv.org/abs/2611.35882v1",
          "publishedAt": "2026-11-26T10:42:45Z",
          "recordPublishedAt": "2026-11-26T10:42:45Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "measurement:big five",
            "measurement:personality",
            "measurement:psychometr"
          ]
        },
        {
          "id": "arxiv:2611.37352",
          "title": "Towards Human-Like Interaction: A Structured Psychological Computation Framework for Persistent Personality, Dynamic Affect, and Experiential Learning",
          "url": "https://arxiv.org/abs/2611.37352v1",
          "publishedAt": "2026-11-27T12:24:25Z",
          "recordPublishedAt": "2026-11-27T12:24:25Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "measurement:personality"
          ]
        },
        {
          "id": "epmc:PPR:PPR1380097",
          "title": "Automating Personality Research with LLMs",
          "url": "https://doi.org/10.31234/osf.io/kz7a9",
          "publishedAt": "2026-11-27T00:00:00Z",
          "recordPublishedAt": "2026-11-27",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "measurement:personality",
            "measurement:psychometr"
          ]
        },
        {
          "id": "epmc:PPR:PPR1380122",
          "title": "Semantic structure and measurement in large language models for psychopathology and psychometrics",
          "url": "https://doi.org/10.31234/osf.io/jrfa9",
          "publishedAt": "2026-11-27T00:00:00Z",
          "recordPublishedAt": "2026-11-27",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "measurement:psychometr"
          ]
        }
      ]
    },
    {
      "id": "methods",
      "title": "质性方法与可复现性 · Qualitative methods & reproducibility",
      "question": "如何审计质性编码、数据泄漏和复现流程？",
      "signal": "过去 7 天检索样本 3 条；仅在五个预设方向中按数量排序。",
      "count": 3,
      "sourceIds": [
        "epmc:MED:43096799",
        "arxiv:2611.32782",
        "epmc:PPR:PPR1380141"
      ],
      "papers": [
        {
          "id": "epmc:MED:43096799",
          "title": "Large language model-mediated educational interventions in medical education: A scoping review and interpretive conceptual synthesis.",
          "url": "https://doi.org/10.1080/0142159x.2026.2756413",
          "publishedAt": "2026-11-26T00:00:00Z",
          "recordPublishedAt": "2026-11-26",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:reproducib"
          ]
        },
        {
          "id": "arxiv:2611.32782",
          "title": "Measuring Layer-wise Intrinsic Dimensionality of FFNs in LLMs via PCA",
          "url": "https://arxiv.org/abs/2611.32782v1",
          "publishedAt": "2026-11-24T15:11:53Z",
          "recordPublishedAt": "2026-11-24T15:11:53Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "methods:qualitative"
          ]
        },
        {
          "id": "epmc:PPR:PPR1380141",
          "title": "Efeito do uso de recursos linguístico-discursivos de interação em prompts para síntese de textos acadêmicos em português",
          "url": "https://doi.org/10.1590/scielopreprints.19024",
          "publishedAt": "2026-11-27T00:00:00Z",
          "recordPublishedAt": "2026-11-27",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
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
        "epmc:PMC:PMC13796318",
        "epmc:PPR:PPR1375621"
      ],
      "papers": [
        {
          "id": "epmc:PMC:PMC13796318",
          "title": "Effects of structured generative AI feedback on data science students' critical thinking: a propensity score matching approach",
          "url": "https://europepmc.org/article/PMC/PMC13796318",
          "publishedAt": "2026-11-26T00:00:00Z",
          "recordPublishedAt": "2026-11-26",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "education:student"
          ]
        },
        {
          "id": "epmc:PPR:PPR1375621",
          "title": "AGI and Education 5.0: A Systematic Review of AGI-Driven Sustainable Education Across the Learning Lifespan",
          "url": "https://doi.org/10.20944/preprints202611.2451.v1",
          "publishedAt": "2026-11-24T00:00:00Z",
          "recordPublishedAt": "2026-11-24",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "education:educati"
          ]
        }
      ]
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
  "lastCompleteDailyAt": "2026-12-04T14:21:49Z",
  "weeklyCoverage": "complete",
  "lastCompleteWeeklyAt": "2026-11-30T18:27:17Z",
  "screeningVersion": "1.1.0",
  "attemptCoverage": {
    "recordsFetched": 500,
    "deduplicatedRecords": 498,
    "eligibleRecords": 87,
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
    "windowStart": "2026-09-05T14:21:49Z",
    "windowEnd": "2026-12-04T14:21:49Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "dailyPolicyVersion": "1.1.0",
  "dailySample": {
    "recordsFetched": 500,
    "deduplicatedRecords": 498,
    "eligibleRecords": 87,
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
    "windowStart": "2026-09-05T14:21:49Z",
    "windowEnd": "2026-12-04T14:21:49Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "weeklySample": {
    "recordsFetched": 500,
    "deduplicatedRecords": 492,
    "eligibleRecords": 101,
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
    "windowStart": "2026-11-23T18:27:17Z",
    "windowEnd": "2026-11-30T18:27:17Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    },
    "weeklyRecords": 30
  },
  "weeklyPolicyVersion": "1.1.0"
};
