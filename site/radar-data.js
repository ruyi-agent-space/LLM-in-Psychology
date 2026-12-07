window.RADAR_DATA = {
  "lastAttemptAt": "2026-12-07T18:32:13Z",
  "dailyUpdatedAt": "2026-12-07T18:32:13Z",
  "weeklyUpdatedAt": "2026-12-07T18:32:13Z",
  "status": {
    "state": "partial",
    "message": "部分来源失败或处于冷却期；可用来源继续更新，样本覆盖不完整。",
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "error",
        "message": "HTTPError: HTTP Error 503: Service Temporarily Unavailable",
        "lastAttemptAt": "2026-12-07T18:32:13Z"
      },
      {
        "source": "arXiv",
        "state": "ok",
        "count": 200,
        "lastAttemptAt": "2026-12-07T18:32:13Z"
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
      "id": "arxiv:2612.01076",
      "title": "Do AI Systems Zone Out? Functional Homeostasis and Graceful Degradation in LLM Agents under Cognitive Load",
      "url": "https://arxiv.org/abs/2612.01076v1",
      "publishedAt": "2026-12-01T06:19:56Z",
      "recordPublishedAt": "2026-12-01T06:19:56Z",
      "updatedAt": "2026-12-01T06:19:56Z",
      "type": "preprint",
      "source": "arXiv",
      "theme": "simulation",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "arxiv:2612.01076",
          "source": "arXiv",
          "url": "https://arxiv.org/abs/2612.01076v1",
          "publishedAt": "2026-12-01T06:19:56Z",
          "type": "preprint"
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
      "id": "arxiv:2611.37352",
      "title": "Towards Human-Like Interaction: A Structured Psychological Computation Framework for Persistent Personality, Dynamic Affect, and Experiential Learning",
      "url": "https://arxiv.org/abs/2611.37352v1",
      "publishedAt": "2026-11-27T12:24:25Z",
      "recordPublishedAt": "2026-11-27T12:24:25Z",
      "updatedAt": "2026-11-27T12:24:25Z",
      "type": "preprint",
      "source": "arXiv",
      "theme": "measurement",
      "dateBasis": "earliest_retrieved_version",
      "versions": [
        {
          "id": "arxiv:2611.37352",
          "source": "arXiv",
          "url": "https://arxiv.org/abs/2611.37352v1",
          "publishedAt": "2026-11-27T12:24:25Z",
          "type": "preprint"
        }
      ],
      "matchedSignals": [
        "LLM-primary:abstract>=2",
        "measurement:personality"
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
      "signal": "过去 7 天检索样本 6 条；仅在五个预设方向中按数量排序。 来源覆盖不完整。",
      "count": 6,
      "sourceIds": [
        "arxiv:2611.41836",
        "arxiv:2612.00384",
        "arxiv:2612.01076",
        "arxiv:2612.01134",
        "arxiv:2612.05848",
        "arxiv:2612.06886"
      ],
      "papers": [
        {
          "id": "arxiv:2611.41836",
          "title": "In Search of Machine Normativity: Towards an Approach to Study Normativity in Large Language Models",
          "url": "https://arxiv.org/abs/2611.41836v2",
          "publishedAt": "2026-11-30T18:34:57Z",
          "recordPublishedAt": "2026-11-30T18:34:57Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.00384",
          "title": "Physical Coding for Brownfield Laboratory Automation with Multi-Modal Agentic Mobile AI Robot",
          "url": "https://arxiv.org/abs/2612.00384v1",
          "publishedAt": "2026-11-30T21:18:05Z",
          "recordPublishedAt": "2026-11-30T21:18:05Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.01076",
          "title": "Do AI Systems Zone Out? Functional Homeostasis and Graceful Degradation in LLM Agents under Cognitive Load",
          "url": "https://arxiv.org/abs/2612.01076v1",
          "publishedAt": "2026-12-01T06:19:56Z",
          "recordPublishedAt": "2026-12-01T06:19:56Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:cogniti"
          ]
        },
        {
          "id": "arxiv:2612.01134",
          "title": "Agent-R: Making More Evidence Matter in Agentic Multi-Path Recommendation",
          "url": "https://arxiv.org/abs/2612.01134v1",
          "publishedAt": "2026-12-01T07:00:01Z",
          "recordPublishedAt": "2026-12-01T07:00:01Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:decision-making"
          ]
        },
        {
          "id": "arxiv:2612.05848",
          "title": "Large Language Models for Computational Social Science",
          "url": "https://arxiv.org/abs/2612.05848v1",
          "publishedAt": "2026-12-03T14:52:54Z",
          "recordPublishedAt": "2026-12-03T14:52:54Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "simulation:human behavio"
          ]
        },
        {
          "id": "arxiv:2612.06886",
          "title": "PTT-Lab: A Platform for Multi-Granularity Personalized Turing Tests",
          "url": "https://arxiv.org/abs/2612.06886v1",
          "publishedAt": "2026-12-04T05:14:48Z",
          "recordPublishedAt": "2026-12-04T05:14:48Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "simulation:social simulat"
          ]
        }
      ]
    },
    {
      "id": "clinical",
      "title": "临床与心理健康 · Clinical & mental health",
      "question": "如何验证心理支持的安全性与真实临床效益？",
      "signal": "过去 7 天检索样本 2 条；仅在五个预设方向中按数量排序。 来源覆盖不完整。",
      "count": 2,
      "sourceIds": [
        "arxiv:2612.04775",
        "arxiv:2612.04885"
      ],
      "papers": [
        {
          "id": "arxiv:2612.04775",
          "title": "PsyCogSim: Creating and Evaluating Psychiatry Interview Transcript Generation using Cognitive Model based Synthetic Patient Simulation",
          "url": "https://arxiv.org/abs/2612.04775v1",
          "publishedAt": "2026-12-03T00:52:02Z",
          "recordPublishedAt": "2026-12-03T00:52:02Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:abstract>=2",
            "clinical:psychiatr",
            "clinical:psychotherap"
          ]
        },
        {
          "id": "arxiv:2612.04885",
          "title": "When LLMs Speak for Groups: Demographic Misrepresentation in Synthetic Survey Responses",
          "url": "https://arxiv.org/abs/2612.04885v1",
          "publishedAt": "2026-12-03T03:06:22Z",
          "recordPublishedAt": "2026-12-03T03:06:22Z",
          "dateBasis": "earliest_retrieved_version",
          "matchedSignals": [
            "LLM-primary:title",
            "clinical:counseling"
          ]
        }
      ]
    },
    {
      "id": "education",
      "title": "教育与发展 · Education & development",
      "question": "学习与发展结果如何在真实环境中验证？",
      "signal": "过去 7 天检索样本 0 条；仅在五个预设方向中按数量排序。 来源覆盖不完整。",
      "count": 0,
      "sourceIds": [],
      "papers": []
    },
    {
      "id": "measurement",
      "title": "心理测量 · Psychometrics",
      "question": "量表、人格与偏差测量是否具有构念效度？",
      "signal": "过去 7 天检索样本 0 条；仅在五个预设方向中按数量排序。 来源覆盖不完整。",
      "count": 0,
      "sourceIds": [],
      "papers": []
    },
    {
      "id": "methods",
      "title": "质性方法与可复现性 · Qualitative methods & reproducibility",
      "question": "如何审计质性编码、数据泄漏和复现流程？",
      "signal": "过去 7 天检索样本 0 条；仅在五个预设方向中按数量排序。 来源覆盖不完整。",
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
  "dailyCoverage": "partial",
  "lastCompleteDailyAt": "2026-12-06T15:17:07Z",
  "weeklyCoverage": "partial",
  "lastCompleteWeeklyAt": "2026-11-30T18:27:17Z",
  "screeningVersion": "1.1.0",
  "attemptCoverage": {
    "recordsFetched": 200,
    "deduplicatedRecords": 200,
    "eligibleRecords": 73,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "error",
        "count": null,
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
    "windowStart": "2026-09-08T18:32:13Z",
    "windowEnd": "2026-12-07T18:32:13Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "dailyPolicyVersion": "1.1.0",
  "dailySample": {
    "recordsFetched": 200,
    "deduplicatedRecords": 200,
    "eligibleRecords": 73,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "error",
        "count": null,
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
    "windowStart": "2026-09-08T18:32:13Z",
    "windowEnd": "2026-12-07T18:32:13Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    }
  },
  "weeklySample": {
    "recordsFetched": 200,
    "deduplicatedRecords": 200,
    "eligibleRecords": 73,
    "sourceLimits": {
      "Europe PMC": 300,
      "arXiv": 200
    },
    "sourceResults": [
      {
        "source": "Europe PMC",
        "state": "error",
        "count": null,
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
    "windowStart": "2026-11-30T18:32:13Z",
    "windowEnd": "2026-12-07T18:32:13Z",
    "queries": {
      "Europe PMC": "(large language model OR large language models OR ChatGPT) AND (psychology OR mental OR cognitive OR personality OR education OR qualitative), FIRST_PDATE within 90 days",
      "arXiv": "(large language model OR ChatGPT) AND (psychology OR mental health OR cognitive OR personality OR education OR qualitative), submittedDate descending"
    },
    "weeklyRecords": 8
  },
  "weeklyPolicyVersion": "1.1.0"
};
