const papers = [
  {
    "id": "512-edge-ai",
    "articleNo": "512",
    "articleDate": "2026-05-12",
    "order": 1,
    "title": "大模型为什么要走向边缘？一文看懂边缘智能、联邦学习与端侧微调",
    "type": "入门文章",
    "level": "基础",
    "venue": "方法背景",
    "venueGroup": "方法背景",
    "paperYear": "",
    "paperName": "系列开篇：边缘智能、联邦学习与端侧微调",
    "authors": "",
    "cover": "",
    "topics": [
      "intro",
      "resource"
    ],
    "topicLabels": [
      "入门",
      "Edge AI"
    ],
    "routes": [
      "starter"
    ],
    "keywords": [
      "边缘智能",
      "联邦学习",
      "端侧微调",
      "隐私",
      "通信开销"
    ],
    "summary": "从边缘计算的基本概念讲起，解释云端大模型为什么不能覆盖所有端侧场景，以及联邦学习和端侧微调为什么会成为自然方向。",
    "problem": "端侧设备的数据敏感、网络不稳定、时延要求高，单纯依赖云端大模型会遇到隐私、延迟和个性化问题。",
    "method": "用边缘智能和联邦学习的基本框架梳理研究问题，再引出端侧微调、资源约束和后续论文阅读主线。",
    "takeaway": "这是整个系列的入口，适合先建立问题背景，再进入 LoRA、Lyapunov 和 Split Federated Learning。",
    "citation": "方法背景文章：大模型为什么要走向边缘？一文看懂边缘智能、联邦学习与端侧微调。",
    "links": []
  },
  {
    "id": "513-lora-edge",
    "articleNo": "513",
    "articleDate": "2026-05-13",
    "order": 2,
    "title": "大模型到了端侧，为什么不能直接微调？从 LoRA 到联邦微调讲清楚",
    "type": "入门文章",
    "level": "基础",
    "venue": "arXiv",
    "venueGroup": "arXiv",
    "paperYear": "2021",
    "paperName": "LoRA: Low-Rank Adaptation of Large Language Models",
    "authors": "Edward J. Hu et al.",
    "cover": "assets/cover-lora-edge.png",
    "topics": [
      "intro",
      "lora",
      "fine-tuning"
    ],
    "topicLabels": [
      "入门",
      "LoRA"
    ],
    "routes": [
      "starter",
      "lora"
    ],
    "keywords": [
      "LoRA",
      "PEFT",
      "全量微调",
      "端侧训练",
      "联邦微调"
    ],
    "summary": "解释为什么端侧不能直接全量微调大模型，并用 LoRA 作为切入点介绍参数高效微调如何降低计算、内存和通信压力。",
    "problem": "全量微调需要保存大量梯度和优化器状态，对手机、边缘设备和无线网络都不友好。",
    "method": "冻结大模型主体，只训练低秩增量矩阵，再讨论它放进联邦学习后的通信和异构问题。",
    "takeaway": "LoRA 不是终点，而是端侧联邦大模型微调的一块基础积木。",
    "citation": "Hu, E. J., et al. LoRA: Low-Rank Adaptation of Large Language Models. arXiv:2106.09685, 2021.",
    "links": [
      {
        "label": "arXiv",
        "url": "https://arxiv.org/abs/2106.09685"
      }
    ]
  },
  {
    "id": "514-lyapunov-intro",
    "articleNo": "514",
    "articleDate": "2026-05-14",
    "order": 3,
    "title": "为什么边缘联邦大模型论文都爱用 Lyapunov 优化？",
    "type": "方法背景",
    "level": "基础",
    "venue": "方法背景",
    "venueGroup": "方法背景",
    "paperYear": "",
    "paperName": "Lyapunov Optimization 在边缘联邦学习中的直觉",
    "authors": "",
    "cover": "assets/cover-lyapunov-edge-fl.png",
    "topics": [
      "intro",
      "lyapunov",
      "resource"
    ],
    "topicLabels": [
      "Lyapunov",
      "在线优化"
    ],
    "routes": [
      "starter",
      "lyapunov"
    ],
    "keywords": [
      "Lyapunov",
      "虚拟队列",
      "长期约束",
      "在线调度",
      "资源优化"
    ],
    "summary": "从无线链路、设备状态和长期平均约束出发，解释 Lyapunov 为什么适合组织边缘联邦学习里的在线资源调度问题。",
    "problem": "边缘系统不是静态优化问题，设备状态、信道、数据价值和能耗预算都会随时间变化。",
    "method": "用虚拟队列表达长期约束，再把长期随机优化转成每一轮可求解的 drift-plus-penalty 子问题。",
    "takeaway": "读后续论文时，可以先找约束、队列、每轮决策变量和子问题求解方法。",
    "citation": "方法背景文章：为什么边缘联邦大模型论文都爱用 Lyapunov 优化？",
    "links": []
  },
  {
    "id": "515-fedft-bandwidth",
    "articleNo": "515",
    "articleDate": "2026-05-15",
    "order": 4,
    "title": "一篇论文看懂 Lyapunov 如何做设备调度和带宽分配",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2025",
    "paperName": "Federated Fine-Tuning for Pre-Trained Foundation Models Over Wireless Networks",
    "authors": "Zixin Wang, Yong Zhou, Yuanming Shi, Khaled B. Letaief",
    "cover": "assets/cover-lyapunov-scheduling-bandwidth.png",
    "topics": [
      "lyapunov",
      "lora",
      "resource",
      "fine-tuning"
    ],
    "topicLabels": [
      "Lyapunov",
      "LoRA"
    ],
    "routes": [
      "lyapunov",
      "lora"
    ],
    "keywords": [
      "设备调度",
      "带宽分配",
      "Foundation Model",
      "无线网络",
      "长期时延"
    ],
    "summary": "用一篇具体的无线联邦微调论文说明：每一轮选哪些设备、分多少带宽，如何和长期平均时延约束一起建模。",
    "problem": "想多选设备提升训练收益，但被选设备越多，上传更新越容易被慢设备拖住。",
    "method": "用 Lyapunov 把长期时延约束转成在线调度，再联合选择设备集合和带宽分配。",
    "takeaway": "边缘联邦大模型论文往往不是只优化模型精度，而是把训练收益和系统时延一起写进问题。",
    "citation": "Wang, Z., Zhou, Y., Shi, Y., and Letaief, K. B. Federated Fine-Tuning for Pre-Trained Foundation Models Over Wireless Networks. IEEE Transactions on Wireless Communications, 24(4):3450-3464, 2025.",
    "links": [
      {
        "label": "DOI",
        "url": "https://doi.org/10.1109/TWC.2025.3531128"
      }
    ]
  },
  {
    "id": "516-zo-fedft",
    "articleNo": "516A",
    "articleDate": "2026-05-16",
    "order": 5,
    "title": "Zeroth-Order FedFT：没有反向传播，大模型还能联邦微调吗？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2026",
    "paperName": "Zeroth-Order Federated Fine-Tuning for Large AI Models in Resource-Constrained Wireless Networks",
    "authors": "Tianle Wang, Yong Zhou, Yuanming Shi, Nan Cheng, Haibo Zhou, H. Vincent Poor",
    "cover": "assets/cover-zo-fedft.png",
    "topics": [
      "lyapunov",
      "lora",
      "resource",
      "fine-tuning"
    ],
    "topicLabels": [
      "ZO",
      "Lyapunov"
    ],
    "routes": [
      "lyapunov",
      "lora"
    ],
    "keywords": [
      "零阶优化",
      "FedFT",
      "反向传播",
      "波束成形",
      "功率控制"
    ],
    "summary": "把零阶优化放进端侧大模型联邦微调场景中，讨论训练算法、无线资源和长期时延约束如何耦合。",
    "problem": "反向传播对端侧设备太重，但只省掉反传还不够，通信和无线资源约束仍然存在。",
    "method": "用零阶优化减少训练内存压力，再结合设备选择、接收波束成形、功率控制和 Lyapunov 在线决策。",
    "takeaway": "算法层面的轻量化必须和系统层面的资源调度一起看。",
    "citation": "Wang, T., Zhou, Y., Shi, Y., Cheng, N., Zhou, H., and Poor, H. V. Zeroth-Order Federated Fine-Tuning for Large AI Models in Resource-Constrained Wireless Networks. IEEE Transactions on Wireless Communications, 2026.",
    "links": [
      {
        "label": "DOI",
        "url": "https://doi.org/10.1109/TWC.2026.3661365"
      }
    ]
  },
  {
    "id": "516-latency-energy",
    "articleNo": "516B",
    "articleDate": "2026-05-16",
    "order": 6,
    "title": "边缘训练不能只看快：时延和能耗怎么一起控？",
    "type": "方法背景",
    "level": "进阶",
    "venue": "方法背景",
    "venueGroup": "方法背景",
    "paperYear": "",
    "paperName": "长期时延与能耗约束下的边缘训练调度",
    "authors": "",
    "cover": "assets/cover-latency-energy.png",
    "topics": [
      "lyapunov",
      "resource"
    ],
    "topicLabels": [
      "能耗",
      "资源调度"
    ],
    "routes": [
      "lyapunov"
    ],
    "keywords": [
      "时延",
      "能耗",
      "虚拟队列",
      "带宽",
      "功率",
      "CPU 频率"
    ],
    "summary": "把时延队列和能耗队列放在一起看，说明为什么边缘训练不能只追求单轮速度，也要控制长期能耗预算。",
    "problem": "功率拉满可以让当前轮更快，但会消耗设备能量，长期看可能破坏能耗约束。",
    "method": "用多个虚拟队列描述多个长期约束，再分析设备调度、带宽、功率和计算频率之间的耦合。",
    "takeaway": "做边缘智能系统论文时，单一资源约束往往不够，时延和能耗需要联合建模。",
    "citation": "方法背景文章：边缘训练不能只看快：时延和能耗怎么一起控？",
    "links": []
  },
  {
    "id": "517-streaming-energy",
    "articleNo": "517",
    "articleDate": "2026-05-17",
    "order": 7,
    "title": "边缘联邦学习为什么要看长期能耗？一篇读懂 Streaming Data 下的 Lyapunov 调度",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TCOM",
    "venueGroup": "IEEE TCOM",
    "paperYear": "2025",
    "paperName": "Energy-Efficient Federated Edge Learning With Streaming Data: A Lyapunov Optimization Approach",
    "authors": "Chung-Hsuan Hu, Zheng Chen, Erik G. Larsson",
    "cover": "assets/cover-streaming-energy.png",
    "topics": [
      "lyapunov",
      "resource"
    ],
    "topicLabels": [
      "Streaming Data",
      "能耗"
    ],
    "routes": [
      "lyapunov"
    ],
    "keywords": [
      "Streaming Data",
      "长期能耗",
      "数据重要性",
      "CPU 频率",
      "功率分配"
    ],
    "summary": "Streaming data 场景下，设备不断产生新数据，信道和能耗状态也在变化。论文把学习收益、训练时延和长期能耗放到同一套在线调度框架里。",
    "problem": "最快的设备不一定最值得选，数据最有价值的设备也可能上传太慢或能耗太高。",
    "method": "用数据重要性、训练时延、计算能耗和传输能耗共同构造每轮调度问题，并通过 Lyapunov 处理长期约束。",
    "takeaway": "边缘联邦学习调度不能只看信道，也要看数据价值和设备长期能耗状态。",
    "citation": "Hu, C.-H., Chen, Z., and Larsson, E. G. Energy-Efficient Federated Edge Learning With Streaming Data: A Lyapunov Optimization Approach. IEEE Transactions on Communications, 73(2):1142-1156, 2025.",
    "links": [
      {
        "label": "DOI",
        "url": "https://doi.org/10.1109/TCOMM.2024.3443731"
      }
    ]
  },
  {
    "id": "518-semi-async-sfl",
    "articleNo": "518",
    "articleDate": "2026-05-18",
    "order": 8,
    "title": "模型太大、设备太弱怎么办？一篇看懂半异步联邦分割学习里的 Lyapunov 优化",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2025",
    "paperName": "Semi-Asynchronous Federated Split Learning for Computing-Limited Devices in Wireless Networks",
    "authors": "H. Ao, H. Tian, W. Ni, G. Nie, D. Niyato",
    "cover": "assets/cover-semi-async-sfl.png",
    "topics": [
      "lyapunov",
      "sfl",
      "resource"
    ],
    "topicLabels": [
      "SFL",
      "Lyapunov"
    ],
    "routes": [
      "lyapunov",
      "sfl"
    ],
    "keywords": [
      "Federated Split Learning",
      "半异步",
      "模型切分",
      "计算受限设备",
      "在线调度"
    ],
    "summary": "当模型本身大到端侧设备跑不动，联邦学习就需要和模型切分结合。文章重点看半异步协同训练如何继续处理长期能耗和在线调度。",
    "problem": "端侧设备计算能力差异大，完全同步会被慢设备拖住，完全异步又会影响训练稳定性。",
    "method": "把半异步协同训练、模型切分、设备选择和资源分配放到 Lyapunov-based alternating optimization 框架里。",
    "takeaway": "SFL 解决模型太大的问题，但没有消除资源调度问题，反而引入了新的切分和协同训练变量。",
    "citation": "Ao, H., Tian, H., Ni, W., Nie, G., and Niyato, D. Semi-Asynchronous Federated Split Learning for Computing-Limited Devices in Wireless Networks. IEEE Transactions on Wireless Communications, 24(6):5196-5212, 2025.",
    "links": [
      {
        "label": "DOI",
        "url": "https://doi.org/10.1109/TWC.2025.3546448"
      }
    ]
  },
  {
    "id": "519-fedlease",
    "articleNo": "519",
    "articleDate": "2026-05-19",
    "order": 9,
    "title": "一个 LoRA 不够用：FedLEASE 如何让联邦大模型学会选择专家？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "NeurIPS",
    "venueGroup": "NeurIPS",
    "paperYear": "2025",
    "paperName": "Adaptive LoRA Experts Allocation and Selection for Federated Fine-Tuning",
    "authors": "Lei Wang, Jieming Bian, Letian Zhang, Jie Xu",
    "cover": "assets/cover-fedlease.png",
    "topics": [
      "lora",
      "fine-tuning"
    ],
    "topicLabels": [
      "LoRA Experts",
      "个性化"
    ],
    "routes": [
      "lora"
    ],
    "keywords": [
      "FedLEASE",
      "LoRA Experts",
      "Mixture-of-Experts",
      "任务异构",
      "个性化联邦微调"
    ],
    "summary": "FedLEASE 的关键问题不是继续压缩参数，而是在客户端任务异构时，让不同客户端拥有更合适的 LoRA expert 组合。",
    "problem": "一个共享 LoRA 可能无法同时适配不同任务、领域、语言风格和用户偏好。",
    "method": "先基于客户端相似性分配 LoRA experts，再让每个客户端自适应选择需要的专家组合。",
    "takeaway": "联邦大模型微调不仅要参数高效，也要异构适配。",
    "citation": "Wang, L., Bian, J., Zhang, L., and Xu, J. Adaptive LoRA Experts Allocation and Selection for Federated Fine-Tuning. Advances in Neural Information Processing Systems 38, 2025.",
    "links": [
      {
        "label": "Paper Page",
        "url": "https://papers.neurips.cc/paper_files/paper/2025/hash/6df1b2b45e64d402588746f79b68b82c-Abstract-Conference.html"
      }
    ]
  },
  {
    "id": "520-sfl-ga",
    "articleNo": "520",
    "articleDate": "2026-05-20",
    "order": 10,
    "title": "Split Federated Learning 如何用 DDQN + 凸优化联合分配算力与带宽",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2026",
    "paperName": "Communication-and-Computation Efficient Split Federated Learning in Wireless Networks: Gradient Aggregation and Resource Management",
    "authors": "Yipeng Liang, Qimei Chen, Rongpeng Li, Guangxu Zhu, Muhammad Kaleem Awan, Hao Jiang",
    "cover": "assets/cover-sfl-ga.png",
    "topics": [
      "sfl",
      "resource"
    ],
    "topicLabels": [
      "SFL",
      "DDQN"
    ],
    "routes": [
      "sfl"
    ],
    "keywords": [
      "SFL-GA",
      "DDQN",
      "凸优化",
      "梯度聚合",
      "切分点",
      "CCC"
    ],
    "summary": "文章重点看 SFL-GA 如何减少 smashed data 频繁传输带来的通信开销，并把切分点、带宽和算力放在同一个优化框架里。",
    "problem": "传统 SFL 需要频繁上传 smashed data 和下载梯度，在无线网络里通信开销很重。",
    "method": "在服务器端做 smashed data 梯度聚合，并用 DDQN 处理离散切分点选择、用凸优化处理连续资源分配。",
    "takeaway": "这是一类可复用的混合优化思路：离散决策交给强化学习，连续资源分配交给凸优化。",
    "citation": "Liang, Y., Chen, Q., Li, R., Zhu, G., Awan, M. K., and Jiang, H. Communication-and-Computation Efficient Split Federated Learning in Wireless Networks: Gradient Aggregation and Resource Management. IEEE Transactions on Wireless Communications, 25:1981-1995, 2026.",
    "links": [
      {
        "label": "DOI",
        "url": "https://doi.org/10.1109/TWC.2025.3594006"
      }
    ]
  },
  {
    "id": "521-fedlodrop",
    "articleNo": "521",
    "articleDate": "2026-05-21",
    "order": 11,
    "title": "LoRA 微调也会过拟合？FedLoDrop 如何用 Dropout 同时提升泛化和压缩通信",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE JSAC",
    "venueGroup": "IEEE JSAC",
    "paperYear": "2026",
    "paperName": "FedLoDrop: Federated LoRA With Dropout for Generalized LLM Fine-Tuning",
    "authors": "Sijing Xie, Dingzhu Wen, Changsheng You, Qimei Chen, Mehdi Bennis, Kaibin Huang",
    "cover": "assets/cover-fedlodrop.png",
    "topics": [
      "lora",
      "fine-tuning",
      "resource",
      "generalization"
    ],
    "topicLabels": [
      "LoRA Dropout",
      "泛化"
    ],
    "routes": [
      "lora",
      "resource"
    ],
    "keywords": [
      "FedLoDrop",
      "LoRA Dropout",
      "泛化误差",
      "通信压缩",
      "P-SCA",
      "联邦微调"
    ],
    "summary": "FedLoDrop 把 Dropout 从训练技巧变成系统优化变量：它同时影响泛化误差、通信量、计算开销和收敛速度，并可根据网络资源动态调整。",
    "problem": "联邦 LoRA 微调虽然参数少，但每个客户端本地数据有限，仍然容易过拟合；同时端侧通信、能耗和时延也会限制可训练参数量。",
    "method": "对 LoRA 矩阵的行与列做随机 Dropout，用稳定性理论分析泛化误差界，再联合优化 Dropout rate、子载波分配和通信计算资源。",
    "takeaway": "Dropout rate 不只是手调超参数，而是边缘联邦微调里连接泛化、通信和资源约束的一枚关键旋钮。",
    "citation": "Xie, S., Wen, D., You, C., Chen, Q., Bennis, M., and Huang, K. FedLoDrop: Federated LoRA With Dropout for Generalized LLM Fine-Tuning. IEEE Journal on Selected Areas in Communications, 44, 2026.",
    "links": []
  },
  {
    "id": "522-roba-rank-bandwidth",
    "articleNo": "522",
    "articleDate": "2026-05-22",
    "order": 12,
    "title": "LoRA Rank 该不该一刀切？异构联邦微调的联合 Rank 与带宽优化",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TVT",
    "venueGroup": "IEEE TVT",
    "paperYear": "2026",
    "paperName": "Joint Rank Optimization and Bandwidth Allocation for Heterogeneous Federated LoRA Fine-Tuning",
    "authors": "Yinan Zou, Zixin Wang, Yuanming Shi, Yong Zhou",
    "cover": "assets/cover-roba-rank-bandwidth.png",
    "topics": [
      "lora",
      "fine-tuning",
      "resource",
      "rank"
    ],
    "topicLabels": [
      "Rank 优化",
      "带宽分配"
    ],
    "routes": [
      "lora",
      "resource"
    ],
    "keywords": [
      "ROBA",
      "异构 rank",
      "带宽分配",
      "sum-rank 约束",
      "交替优化",
      "联邦 LoRA"
    ],
    "summary": "这篇短文把 LoRA rank 从固定超参数改写成动态资源，让不同能力和不同信道状态的设备每轮使用不同 rank，并与带宽分配一起优化。",
    "problem": "边缘设备算力和无线信道高度异构，统一 LoRA rank 往往让弱设备掉队、强设备浪费，也无法利用瞬时信道差异。",
    "method": "用 sum-rank 约束保证总体表达能力，再通过交替优化分别求解 rank 分配和带宽分配，最小化最慢设备决定的每轮训练时间。",
    "takeaway": "异构 LoRA 不只要改聚合，也要把 rank、带宽和 straggler effect 放在同一个资源分配问题里看。",
    "citation": "Zou, Y., Wang, Z., Shi, Y., and Zhou, Y. Joint Rank Optimization and Bandwidth Allocation for Heterogeneous Federated LoRA Fine-Tuning. IEEE Transactions on Vehicular Technology, 75(4):7025-7029, 2026.",
    "links": []
  },
  {
    "id": "523-jcsrc",
    "articleNo": "523",
    "articleDate": "2026-05-23",
    "order": 13,
    "title": "多任务联邦学习：客户选择和资源配置，分开优化为什么不够？",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TC",
    "venueGroup": "IEEE TC",
    "paperYear": "2025",
    "paperName": "JCSRC: Joint Client Selection and Resource Configuration for Energy-Efficient Multi-Task Federated Learning",
    "authors": "Junpeng Ke, Junlong Zhou, Dan Meng, Yue Zeng, Yizhou Shi, Xiangmou Qu, Song Guo",
    "cover": "assets/cover-jcsrc.png",
    "topics": [
      "resource",
      "multi-task",
      "reinforcement"
    ],
    "topicLabels": [
      "多任务 FL",
      "MARL + PSO"
    ],
    "routes": [
      "resource"
    ],
    "keywords": [
      "JCSRC",
      "多任务联邦学习",
      "客户选择",
      "资源配置",
      "MADDPG",
      "PSO",
      "Jetson 测试床"
    ],
    "summary": "JCSRC 面向多任务联邦学习，把客户选择和频率、带宽配置放进同一个框架：上层用 MADDPG 选设备，下层用 PSO 配资源。",
    "problem": "多任务场景下，一台设备可能同时服务多个模型，客户选择会改变资源负载，资源配置又会反过来影响能耗、时延和后续选择。",
    "method": "将黑箱的客户选择交给多智能体强化学习，将有明确能耗模型的资源配置交给带理论约束的 PSO，并在 Jetson 测试床上验证。",
    "takeaway": "对多任务 FL 来说，关键不只是选更好的设备，而是把选谁和怎么分资源一起优化。",
    "citation": "Ke, J., Zhou, J., Meng, D., Zeng, Y., Shi, Y., Qu, X., and Guo, S. JCSRC: Joint Client Selection and Resource Configuration for Energy-Efficient Multi-Task Federated Learning. IEEE Transactions on Computers, 74(12):4094-4108, 2025.",
    "links": []
  },
  {
    "id": "524-fah-qlora",
    "articleNo": "524",
    "articleDate": "2026-05-24",
    "order": 14,
    "title": "量化底座 + 自适应 Rank：联邦 LoRA 微调的「时间-内存」双降方案",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE INFOCOM",
    "venueGroup": "IEEE INFOCOM",
    "paperYear": "2025",
    "paperName": "Federated Adaptive Fine-Tuning of Large Language Models with Heterogeneous Quantization and LoRA",
    "authors": "Zhidong Gao, Zhenxiao Zhang, Yuanxiong Guo, Yanmin Gong",
    "cover": "assets/cover-fah-qlora.png",
    "topics": [
      "lora",
      "fine-tuning",
      "resource",
      "rank",
      "quantization"
    ],
    "topicLabels": [
      "量化底座",
      "自适应 Rank"
    ],
    "routes": [
      "lora",
      "resource"
    ],
    "keywords": [
      "FAH-QLoRA",
      "底座量化",
      "异构 rank",
      "两阶段优化",
      "内存优化",
      "联邦 LoRA"
    ],
    "summary": "FAH-QLoRA 把底座模型量化到 4-bit 以减少内存占用，再通过两阶段自适应 rank 分配让异构设备各取所需的能力，同时降低训练时间和显存开销。",
    "problem": "联邦 LoRA 微调虽然可训练参数少，但底座模型仍需完整加载到显存——LLaMA-7B 16-bit LoRA 需约 19.5 GB，边缘设备根本装不下。",
    "method": "底座量化（大幅降低内存占用）+ 两阶段自适应 rank（先确定满足时延的 rank 上界，再在能耗约束下精细化分配）。",
    "takeaway": "量化 + LoRA 不是两个独立技术的简单拼接，底座量化释放的内存空间可以被更灵活地用于提高 rank 或支持更大 batch。",
    "citation": "Gao, Z., Zhang, Z., Guo, Y., and Gong, Y. Federated Adaptive Fine-Tuning of Large Language Models with Heterogeneous Quantization and LoRA. IEEE INFOCOM 2025.",
    "links": []
  },
  {
    "id": "525-fedara",
    "articleNo": "525",
    "articleDate": "2026-05-25",
    "order": 15,
    "title": "截断SVD + 重要性投票 + 模块级剪枝：FedARA 的「结构-通信-计算」三重优化",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TC",
    "venueGroup": "IEEE TC",
    "paperYear": "2026",
    "paperName": "Adaptive Rank Allocation for Federated Parameter-Efficient Fine-Tuning of Language Models",
    "authors": "Fei Wu, Jia Hu, Geyong Min, Shiqiang Wang",
    "cover": "assets/cover-fedara.png",
    "topics": [
      "lora",
      "fine-tuning",
      "resource",
      "rank"
    ],
    "topicLabels": [
      "SVD 截断",
      "模块剪枝"
    ],
    "routes": [
      "lora",
      "resource"
    ],
    "keywords": [
      "FedARA",
      "截断SVD",
      "动态 rank",
      "模块剪枝",
      "结构优化",
      "联邦 LoRA"
    ],
    "summary": "FedARA 把 LoRA 的 rank 分配问题推进到「结构-通信-计算」三个维度联合优化的层面，用截断 SVD 压缩参数、重要性投票挑模块、模块级剪枝砍冗余。",
    "problem": "Non-IID 数据下联邦 PEFT 的精度下降比全参数联邦微调更严重，现有的异构 rank 方案只考虑通信-计算二维，忽略了模型结构维度的优化空间。",
    "method": "截断 SVD 降低 rank 内的通信量 + 重要性投票选出关键模块 + 模块级剪枝砍掉贡献小的层，三者联合优化形成结构-通信-计算三重闭环。",
    "takeaway": "rank 分配不仅要看设备和信道，还要看模块本身的重要性——不是所有模块的 rank 都应该用同一种分配策略。",
    "citation": "Wu, F., Hu, J., Min, G., and Wang, S. Adaptive Rank Allocation for Federated Parameter-Efficient Fine-Tuning of Language Models. IEEE Transactions on Computers, 75(4), 2026.",
    "links": []
  },
  {
    "id": "526-kg-cs",
    "articleNo": "526",
    "articleDate": "2026-05-26",
    "order": 16,
    "title": "离线 KG + 在线选择：联邦 LLM 微调的「数据异构感知」客户端调度方案",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Data Divergence-Aware Client Selection via Knowledge Graph for Federated LLM Fine-Tuning",
    "authors": "Bihai Zhang, Dan Wang, Yifei Zhu, Zhu Han",
    "cover": "assets/cover-kg-cs.png",
    "topics": [
      "fine-tuning",
      "resource",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "知识图谱",
      "Client Selection"
    ],
    "routes": [
      "resource"
    ],
    "keywords": [
      "KG-CS",
      "知识图谱",
      "客户端选择",
      "数据异构",
      "PASA",
      "概率优化",
      "联邦微调"
    ],
    "summary": "把 client selection 从「边训边测」变成「先建图、再选择」：离线用知识图谱衡量客户端数据差异，在线用 PASA 概率优化兼顾系统异构与统计异构。",
    "problem": "联邦 LLM 微调总共几十轮，在线测量数据异构代价太高；系统异构（straggler）和统计异构（Non-IID）互相放大，大部分方案只能按住一头。",
    "method": "离线构建知识图谱（抽取三元组→补全→对齐）度量数据差异，在线用 PASA 概率优化联合最小化收敛时延与数据异构度。",
    "takeaway": "两阶段范式（离线度量+在线决策）比具体用什么知识表示更重要——任何 FL 场景下，只要测量成本远高于决策成本，这个拆分就值得考虑。",
    "citation": "Zhang, B., Wang, D., Zhu, Y., and Han, Z. Data Divergence-Aware Client Selection via Knowledge Graph for Federated LLM Fine-Tuning. IEEE Transactions on Mobile Computing, 25(2):2399-2412, 2026.",
    "links": []
  },
  {
    "id": "527-flm-topk",
    "articleNo": "527",
    "articleDate": "2026-05-27",
    "order": 17,
    "title": "FLM-TopK：把梯度「分区间」后再稀疏，联邦 LLM 微调能省多少通信？",
    "type": "论文精读",
    "level": "深入",
    "venue": "arXiv",
    "venueGroup": "arXiv",
    "paperYear": "2025",
    "paperName": "FLM-TopK: Expediting Federated Large Language Model Tuning by Sparsifying Intervalized Gradients",
    "authors": "Wenqi Qiu, Yipeng Zhou, Jinzhi Wang, Quan Z. Sheng, Laizhong Cui",
    "cover": "assets/cover-flm-topk.png",
    "topics": [
      "fine-tuning",
      "resource",
      "lora"
    ],
    "topicLabels": [
      "梯度压缩",
      "TopK 稀疏"
    ],
    "keywords": [
      "FLM-TopK",
      "梯度压缩",
      "TopK",
      "区间化",
      "PID 开销",
      "LoRA",
      "联邦 LLM 微调"
    ],
    "summary": "FLM-TopK 不在全局梯度向量上直接做 TopK，而是先把梯度划分成多个区间，再在区间内独立稀疏化，从而显著降低位置编号 PID 的通信开销。",
    "problem": "联邦 LLM 微调中客户端需要反复上传 LoRA 梯度，TopK 稀疏化虽然能减少梯度值数量，但百万级梯度维度会让位置编号 PID 开销变得很重。",
    "method": "基于 LLM 微调梯度更接近高斯分布的观察，先对梯度做区间化，再在每个区间内执行 TopK，并通过交替凸优化联合选择区间大小、稀疏策略和分包参数。",
    "takeaway": "通信压缩不能只看传多少梯度值，也要看位置编码和压缩误差；区间化 TopK 是一类兼顾 PID 开销、精度和可部署性的梯度压缩思路。",
    "citation": "Qiu, W., Zhou, Y., Wang, J., Sheng, Q. Z., and Cui, L. FLM-TopK: Expediting Federated Large Language Model Tuning by Sparsifying Intervalized Gradients. 2025.",
    "links": []
  },
  {
    "id": "528-perazzone-lyapunov",
    "articleNo": "528",
    "articleDate": "2026-05-28",
    "order": 18,
    "title": "FL 设备调度最怕偏差？反向概率加权让选择概率随便调",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TON",
    "venueGroup": "IEEE TON",
    "paperYear": "2025",
    "paperName": "Communication-Efficient Device Scheduling for Federated Learning Using Lyapunov Optimization",
    "authors": "Jake B. Perazzone, Shiqiang Wang, Mingyue Ji, Kevin Chan",
    "cover": "assets/cover-perazzone-lyapunov.png",
    "topics": [
      "resource",
      "scheduling"
    ],
    "topicLabels": [
      "设备调度",
      "Lyapunov 优化"
    ],
    "keywords": [
      "反向概率加权",
      "Lyapunov",
      "设备调度",
      "功率分配",
      "收敛界",
      "流形优化"
    ],
    "summary": "用 1/q 反向概率加权保证任意选择概率下的无偏收敛，将收敛界直接写入 Lyapunov 目标函数，功率用 Lambert W 解析解、设备选择用流形优化——最高 8.5× 加速。",
    "problem": "不均匀设备选择会导致模型漂移，而此前工作要么假设均匀选择要么把概率当固定参数，没有把收敛分析和在线调度连成一条线。",
    "method": "1/q 加权保证聚合无偏 → 推导非凸收敛界 → 将收敛界作为 Lyapunov 目标函数 → 功率用 Lambert W 解析解 + 设备选择用 Manopt 流形优化。",
    "takeaway": "收敛分析和调度设计可以解耦：1/q 加权保证无偏，调度器自由优化选择概率；把收敛界写进目标函数让 Lyapunov 调度直接为学习质量做优化。",
    "citation": "Perazzone, J. B., Wang, S., Ji, M., and Chan, K. Communication-Efficient Device Scheduling for Federated Learning Using Lyapunov Optimization. IEEE Trans. Netw., 33(4), 2025.",
    "links": []
  },
  {
    "id": "529-offsite-tuning",
    "articleNo": "529",
    "articleDate": "2026-05-29",
    "order": 19,
    "title": "异地微调 + 物理层安全 + 联合资源分配：大模型边缘部署的三角博弈",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Optimizing Resource Allocation and Secure Wireless Communication in Large Model based Mobile Edge Computing Systems",
    "authors": "Zefan Wang, Jun Zhao, Yitong Wang",
    "cover": "assets/cover-offsite-tuning-pls.png",
    "topics": [
      "fine-tuning",
      "resource",
      "security"
    ],
    "topicLabels": [
      "异地微调",
      "物理层安全"
    ],
    "keywords": [
      "offsite-tuning",
      "物理层安全",
      "资源分配",
      "Dinkelbach",
      "SCA",
      "B&B",
      "分数规划"
    ],
    "summary": "将 adapter 提取比例和 emulator 压缩率作为优化变量，在物理层安全约束下与带宽、功率、GPU 频率联合求解，最大化效用-成本比。",
    "problem": "offsite-tuning 中 adapter 取多大、emulator 压多少、如何在窃听者存在下安全传输——三个决策共享物理资源但此前未在统一框架中优化。",
    "method": "Dinkelbach 变换处理分数目标 → 交替优化拆分子问题 → SCA + B&B 处理非凸约束和离散变量 → FP + KKT 推导闭式解。",
    "takeaway": "把模型架构参数（φ, χe）变成优化变量的思路比具体用了什么求解器更有复用价值——这在边缘大模型部署中还远未被充分挖掘。",
    "citation": "Wang, Z., Zhao, J., and Wang, Y. Optimizing Resource Allocation and Secure Wireless Communication in Large Model based Mobile Edge Computing Systems. IEEE Trans. Mobile Comput., 2026.",
    "links": []
  },
  {
    "id": "530-frlora",
    "articleNo": "530",
    "articleDate": "2026-05-30",
    "order": 20,
    "title": "FedAvg + LoRA 在 Non-IID 下为什么不够用？FRLoRA 用残差累积 + SVD 重初始化破局",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICLR",
    "venueGroup": "ICLR",
    "paperYear": "2025",
    "paperName": "Federated Residual Low-Rank Adaptation of Large Language Models",
    "authors": "Yunlu Yan, Chun-Mei Feng, Wangmeng Zuo, Rick Siow Mong Goh, Yong Liu, Lei Zhu",
    "cover": "assets/cover-frlora.png",
    "topics": [
      "fine-tuning",
      "lora"
    ],
    "topicLabels": [
      "LoRA",
      "Non-IID"
    ],
    "keywords": [
      "FRLoRA",
      "残差累积",
      "SVD 重初始化",
      "联邦 LoRA",
      "Non-IID",
      "client drift"
    ],
    "summary": "FedAvg+LoRA 在 Non-IID 下的失效根植于 rank 约束锁死全局更新空间和 LoRA 特有的 client drift。FRLoRA 用残差累积突破 rank 上限、SVD 重初始化消除漂移。",
    "problem": "FedAvg+LoRA 在 Non-IID 数据下表现差，且 FedProx/SCAFFOLD 等为 FFT 设计的联邦优化算法套到 LoRA 上反而更差。",
    "method": "残差累积 ΔW^t 叠加到全局权重（突破单轮 rank≤r 限制）+ 每轮 SVD 重初始化 B_k/A_k 到主奇异空间（消除 client drift）。两个机制互补。",
    "takeaway": "LoRA-based FL 的 Non-IID 问题需要全新解法，不能复用 FFT 时代的工具箱；残差累积和 SVD 重初始化不是独立改进，而是相互依赖——前者提供空间，后者稳定方向。",
    "citation": "Yan, Y., Feng, C.-M., Zuo, W., Goh, R. S. M., Liu, Y., and Zhu, L. Federated Residual Low-Rank Adaptation of Large Language Models. In Proc. ICLR, 2025.",
    "links": []
  },
  {
    "id": "531-fed-hello",
    "articleNo": "531",
    "articleDate": "2026-05-31",
    "order": 21,
    "title": "异构设备上 LoRA 层该怎么分？Fed-HeLLo：关键层给强设备、弱设备只训核心",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TNNLS",
    "venueGroup": "IEEE TNNLS",
    "paperYear": "2025",
    "paperName": "Fed-HeLLo: Efficient Federated Foundation Model Fine-Tuning With Heterogeneous LoRA Allocation",
    "authors": "Jianyi Zhang, Yilian Zhao, Haoze Lv, Yiran Wang, Sijing Xie, Salim El Rouayheb",
    "cover": "assets/cover-fed-hello.png",
    "topics": [
      "fine-tuning",
      "lora",
      "resource"
    ],
    "topicLabels": [
      "LoRA 分配",
      "层冻结"
    ],
    "keywords": [
      "Fed-HeLLo",
      "异构 LoRA",
      "FIM-HLA",
      "GD-HLA",
      "层冻结",
      "联邦微调"
    ],
    "summary": "Fed-HeLLo 不追问每层给多少 rank，而是追问哪些层值得训。FIM-HLA 每轮动态打分，GD-HLA 用几何先验冷启动，-38% 计算量 + 更强精度。",
    "problem": "异构设备参与联邦 LoRA 微调时，弱设备训不动全量 LoRA 层——此前方法降 rank 但内存瓶颈在激活值存储不在参数本身。",
    "method": "FIM-HLA 用 Fisher 信息矩阵每轮给 LoRA 层动态打分 + RGD-HLA 用四种几何模式（三角形/倒三角形/瓶颈/均匀）做冷启动和覆盖保证，两策略交替使用。",
    "takeaway": "资源异构场景下'选对层'比'每层少训一点'更有效——少训几层但训满 rank 比每层都训但 r=1 能更完整地保留任务子空间信息。",
    "citation": "Zhang, J., Zhao, Y., Lv, H., Wang, Y., Xie, S., and El Rouayheb, S. Fed-HeLLo: Efficient Federated Foundation Model Fine-Tuning With Heterogeneous LoRA Allocation. IEEE Trans. Neural Netw. Learn. Syst., 36(10), 2025.",
    "links": []
  },
  {
    "id": "61-aircomp-lora-disaster",
    "articleNo": "61",
    "articleDate": "2026-06-01",
    "order": 22,
    "title": "无人机灾后救援 + AirComp + LoRA：生成式模型的联邦微调怎样才能最省电？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TCCN",
    "venueGroup": "IEEE TCCN",
    "paperYear": "2026",
    "paperName": "Energy-Efficient Over-the-Air Computation for Federated Generative Model Fine-Tuning in Unmanned Vehicle-Assisted Disaster Relief",
    "authors": "Yikun Zhao, Lei Feng, Fanqin Zhou, Wenjing Li, Zehui Xiong, Hongyang Du, Celimuge Wu, Song Guo, Tony Q. S. Quek, Zhu Han",
    "cover": "assets/cover-aircomp-lora-disaster.png",
    "topics": [
      "fine-tuning",
      "lora",
      "resource"
    ],
    "topicLabels": [
      "AirComp",
      "联邦 LoRA",
      "生成式模型"
    ],
    "keywords": [
      "AirComp",
      "联邦 LoRA",
      "Stable Diffusion",
      "灾后救援",
      "BCD",
      "能耗优化"
    ],
    "summary": "把 AirComp、LoRA 和扩散模型放到 UAV/UGV 灾后救援场景里，联合优化带宽、功率、算力和去噪因子，让生成式模型联邦微调在保证图像质量的同时降低系统能耗。",
    "problem": "灾后救援中的 UGV 数据分散、电池有限、无线带宽紧，传统联邦微调需要多设备分别上传 LoRA，通信能耗随设备数增长；AirComp 又会引入直接耦合到 LoRA 权重的聚合失真。",
    "method": "构建 UAV 辅助的 AirComp 联邦生成式模型微调框架，将系统能耗和 AirComp MSE 约束写入同一优化问题，并用 BCD 分解带宽、功率、算力和去噪因子四个子问题。",
    "takeaway": "AirComp 的'聚合即通信'适合多 UGV 协作场景，但在 LoRA 扩散模型中必须正视信道噪声与 rank、MSE 容忍度之间的耦合，资源优化不能只看通信量。",
    "citation": "Zhao, Y., Feng, L., Zhou, F., Li, W., Xiong, Z., Du, H., Wu, C., Guo, S., Quek, T. Q. S., and Han, Z. Energy-Efficient Over-the-Air Computation for Federated Generative Model Fine-Tuning in Unmanned Vehicle-Assisted Disaster Relief. IEEE Trans. Cogn. Commun. Netw., 12, 2026.",
    "links": []
  },
  {
    "id": "62-eh-quantization",
    "articleNo": "62",
    "articleDate": "2026-06-02",
    "order": 23,
    "title": "能量采集 + 联邦学习：客户端选择和量化精度怎么联合优化才不浪费能源？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2024",
    "paperName": "Joint Client Scheduling and Quantization Optimization in Energy Harvesting-Enabled Federated Learning Networks",
    "authors": "Zhengwei Ni, Zhaoyang Zhang, Nguyen Cong Luong, Dusit Niyato, Dong In Kim, Shaohan Feng",
    "cover": "assets/cover-eh-quantization.png",
    "topics": [
      "resource",
      "quantization",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "能量采集",
      "客户端调度",
      "模型量化"
    ],
    "keywords": [
      "Energy Harvesting",
      "客户端选择",
      "随机量化",
      "能量因果",
      "公平调度",
      "MINLP"
    ],
    "summary": "在 EH 供电的 FL 网络中联合优化客户端选择、量化精度和传输能耗，用 MINLP 到凸等价变换求全局最优，同时证明固定量化精度仍不损 O(1/T) 收敛速率。",
    "problem": "能量采集设备只能先采集后使用，客户端调度不能只看数据和信道；量化精度越高上传能耗越大，而过度贪心选择高能量设备又会在 Non-IID 下破坏数据覆盖。",
    "method": "基于收敛界构造带 A_t 权重的量化误差目标，加入能量因果、频谱效率和公平调度约束，再用 big-M 辅助变量把非凸耦合改写为凸 MINLP。",
    "takeaway": "EH 联邦学习里的资源分配核心不是单纯省电，而是在能量因果、量化精度和数据公平之间做全局权衡；早期训练轮次的量化精度尤其关键。",
    "citation": "Ni, Z., Zhang, Z., Luong, N. C., Niyato, D., Kim, D. I., and Feng, S. Joint Client Scheduling and Quantization Optimization in Energy Harvesting-Enabled Federated Learning Networks. IEEE Trans. Wireless Commun., 23(8), 2024.",
    "links": []
  },
  {
    "id": "63-freezing-power",
    "articleNo": "63",
    "articleDate": "2026-06-03",
    "order": 24,
    "title": "参数冻结 + 功率控制：一个双时间尺度的 Lyapunov 框架，把联邦训练的能耗压到最低",
    "type": "论文精读",
    "level": "深入",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2025",
    "paperName": "A Two-Timescale Approach for Wireless Federated Learning With Parameter Freezing and Power Control",
    "authors": "Jinhao Ouyang, Yuan Liu, Hang Liu",
    "cover": "assets/cover-freezing-power.png",
    "topics": [
      "lyapunov",
      "resource"
    ],
    "topicLabels": [
      "Lyapunov 优化",
      "参数冻结",
      "功率控制"
    ],
    "keywords": [
      "参数冻结",
      "双时间尺度",
      "Lyapunov",
      "功率控制",
      "能耗优化",
      "无线联邦学习"
    ],
    "summary": "利用训练中后期大量参数趋于稳定的现象，大时间尺度决定冻结比例、小时间尺度做功率控制，用 Lyapunov 虚拟队列同时压低能耗和收敛误差。",
    "problem": "联邦训练后期很多参数已基本稳定，却仍被完整计算和上传；冻结可以省电，但冻结过多会伤收敛，功率控制又会影响传输中断和长期能量预算。",
    "method": "把训练划分为帧和时隙，建立冻结误差与中断误差的收敛界，并通过 Lyapunov 漂移加惩罚将问题分解为大时间尺度的冻结比例子问题和小时间尺度的功率控制子问题。",
    "takeaway": "参数冻结和功率控制必须联动：冻结减少计算通信量，功率减少中断，两者共享长期能量预算；双时间尺度分解让这类无线 FL 能耗控制可以用闭式解在线执行。",
    "citation": "Ouyang, J., Liu, Y., and Liu, H. A Two-Timescale Approach for Wireless Federated Learning With Parameter Freezing and Power Control. IEEE Trans. Mobile Comput., 24(9), 2025.",
    "links": []
  },
  {
    "id": "64-sfl-imbalance",
    "articleNo": "64",
    "articleDate": "2026-06-03",
    "order": 24,
    "title": "类别不平衡 + 设备异构 + 模型切分：一个 SFL 框架同时解决三个联邦痛点",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TWC",
    "venueGroup": "IEEE TWC",
    "paperYear": "2025",
    "paperName": "Tackling Class Imbalance and Client Heterogeneity for Split Federated Learning in Wireless Networks",
    "authors": "Chunfeng Xie, Zhixiong Chen, Wenqiang Yi, Hyundong Shin, Arumugam Nallanathan",
    "cover": "assets/cover-64.png",
    "topics": [
      "data-heterogeneity",
      "resource"
    ],
    "topicLabels": [
      "Split FL",
      "类别不平衡",
      "设备异构"
    ],
    "keywords": [
      "类别不平衡",
      "Split Federated Learning",
      "模型切分",
      "设备异构",
      "无线网络"
    ],
    "summary": "一个统一的 SFL 框架同时处理类别不平衡（数据侧）、设备异构（算力侧）和模型切分（系统侧）三个问题。",
    "problem": "类别不平衡导致全局模型偏向多数类，设备异构使统一切分不可行，现有方案各自解决单一问题。",
    "method": "设计类别感知的损失重加权+自适应模型切分策略，在 SFL 框架下联合优化。",
    "takeaway": "三个问题（数据、算力、系统）在 SFL 框架下存在耦合——分开解决不如联合优化有效。",
    "citation": "Xie, C., Chen, Z., Yi, W., Shin, H., and Nallanathan, A. Tackling Class Imbalance and Client Heterogeneity for Split Federated Learning in Wireless Networks. IEEE Trans. Wireless Commun., 24(6), Jun. 2025.",
    "links": []
  },
  {
    "id": "65-zorba",
    "articleNo": "65",
    "articleDate": "2026-06-05",
    "order": 25,
    "title": "零阶优化 + 异构块激活：联邦微调 LLM 如何同时省显存和省通信",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE INFOCOM",
    "venueGroup": "IEEE INFOCOM",
    "paperYear": "2026",
    "paperName": "ZorBA: Zeroth-order Federated Fine-tuning of LLMs with Heterogeneous Block Activation",
    "authors": "Chuiyang Meng, Ming Tang, Vincent W.S. Wong",
    "cover": "assets/cover-65.png",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "零阶优化",
      "FedFT",
      "内存效率"
    ],
    "keywords": [
      "零阶优化",
      "联邦微调",
      "异构块激活",
      "显存约束",
      "通信压缩"
    ],
    "summary": "用零阶优化(仅需前向传播)替代一阶反向传播，结合客户端自适应异构块激活——在严格显存和通信约束下实现联邦 LLM 微调。",
    "problem": "标准 FL+LoRA 仍需保存激活和梯度，显存和通信仍是瓶颈。零阶优化省去反向传播但收敛慢。",
    "method": "零阶梯度估计(仅需前向)+异构块激活(每设备根据显存容量激活不同层数)，在 FedAvg 框架下聚合。",
    "takeaway": "零阶优化的内存优势在联邦 LLM 微调中特别适合边缘设备——前向传播的显存远小于反向传播。代价是收敛需要更多轮次。",
    "citation": "Meng, C., Tang, M., and Wong, V.W.S. ZorBA: Zeroth-order Federated Fine-tuning of LLMs with Heterogeneous Block Activation. In Proc. IEEE INFOCOM, 2026.",
    "links": []
  },
  {
    "id": "66-fedkrso",
    "articleNo": "66",
    "articleDate": "2026-06-05",
    "order": 26,
    "title": "K 个随机种子替代全参数传输：FedKRSO 如何让联邦全参数微调的通信和显存降到 LoRA 级别",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE INFOCOM",
    "venueGroup": "IEEE INFOCOM",
    "paperYear": "2026",
    "paperName": "FedKRSO: Communication and Memory Efficient Federated Fine-Tuning of Large Language Models",
    "authors": "Guohao Yang, Tongle Wu, Yuanxiong Guo, Ying Sun, Yanmin Gong",
    "cover": "assets/cover-66.png",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "FedFT",
      "通信压缩",
      "随机种子"
    ],
    "keywords": [
      "全参数微调",
      "随机种子",
      "通信压缩",
      "显存效率",
      "联邦学习"
    ],
    "summary": "用 K 个随机种子+共享随机性替代全参数传输——联邦全参数微调达到 LoRA 级别的通信和显存开销。",
    "problem": "LoRA 的性能上限低于全参数微调，但全参数微调在联邦场景下通信和显存开销巨大。",
    "method": "客户端和服务端共享随机种子→生成相同的随机投影矩阵→客户端上传低维投影而非全参数更新→服务端重建。",
    "takeaway": "共享随机性是压缩 FL 通信的一个精致技巧——投影矩阵不需要传输，因为双方用相同的种子可以重新生成。性能几乎达到全参数微调上限。",
    "citation": "Yang, G., Wu, T., Guo, Y., Sun, Y., and Gong, Y. FedKRSO: Communication and Memory Efficient Federated Fine-Tuning of Large Language Models. In Proc. IEEE INFOCOM, 2026.",
    "links": []
  },
  {
    "id": "67-aircomp-dp",
    "articleNo": "67",
    "articleDate": "2026-06-07",
    "order": 27,
    "title": "空中计算 + 差分隐私：AdaScale 如何用一个标量在线平衡联邦学习的收敛和隐私",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE INFOCOM",
    "venueGroup": "IEEE INFOCOM",
    "paperYear": "2026",
    "paperName": "Privacy Enhancement in Over-the-Air Federated Learning via Adaptive Receive Scaling",
    "authors": "Faeze Moradi Kalarde, Ben Liang, Min Dong, Yahia A. Eldemerdash Ahmed, Ho Ting Cheng",
    "cover": "assets/cover-67.png",
    "topics": [
      "resource",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "空中计算",
      "差分隐私",
      "自适应缩放"
    ],
    "keywords": [
      "Over-the-Air FL",
      "差分隐私",
      "自适应接收缩放",
      "隐私-收敛平衡",
      "在线优化"
    ],
    "summary": "在 Over-the-Air FL 中，用 AdaScale——一个在线自适应接收端标量缩放因子——动态平衡差分隐私噪声和收敛速度。",
    "problem": "Over-the-Air FL 的空中聚合天然引入信道噪声，加上 DP 噪声后收敛严重退化。固定缩放因子无法适应时变信道。",
    "method": "AdaScale：服务器根据本轮信道状态和当前收敛阶段在线调整接收端缩放因子→在不额外增加通信的前提下优化隐私-收敛权衡。",
    "takeaway": "空中计算场景下的隐私保护不能照搬标准 FL 的方法——信道噪声和 DP 噪声在聚合时叠加，需要联合管理。AdaScale 用一个标量实现这一点。",
    "citation": "Kalarde, F. M., Liang, B., Dong, M., Ahmed, Y. A. E., and Cheng, H. T. Privacy Enhancement in Over-the-Air Federated Learning via Adaptive Receive Scaling. In Proc. IEEE INFOCOM, 2026.",
    "links": []
  },
  {
    "id": "610-llm-dt-lyapunov",
    "articleNo": "610",
    "articleDate": "2026-06-10",
    "order": 28,
    "title": "LLM 替代 MARL + Lyapunov 队列管理：DT 边缘网络中任务卸载与资源分配的新范式",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Large Language Model-Based Task Offloading and Resource Allocation for Digital Twin Edge Computing Networks",
    "authors": "Qiong Wu, Yu Xie, Pingyi Fan, Dong Qin, Kezhi Wang, Nan Cheng, Khaled B. Letaief",
    "cover": "assets/cover-610.png",
    "topics": [
      "resource",
      "fine-tuning",
      "intro"
    ],
    "topicLabels": [
      "DT",
      "Lyapunov",
      "LLM"
    ],
    "keywords": [
      "数字孪生",
      "Lyapunov优化",
      "LLM",
      "In-Context Learning",
      "MARL",
      "任务卸载",
      "资源分配"
    ],
    "summary": "Lyapunov 将长期队列稳定约束转为每轮可解问题，LLM in-context learning 零训练替代 MARL 做任务卸载——两个工具的协作比各自单独使用更有范式意义。",
    "problem": "MARL 每次换场景需要重新训练，泛化差。LLM 推理时延高，不适合毫秒级实时调度。",
    "method": "Lyapunov 漂移+惩罚把长期队列稳定转为每轮短期决策，LLM 从 MARL 生成的 case set 中检索相似案例进行 in-context 推理。",
    "takeaway": "LLM 替代 DRL 适合秒级决策场景（任务卸载），不适合毫秒级实时控制。Lyapunov 简化后的决策空间降低了 LLM 推理难度。",
    "citation": "Wu, Q., Xie, Y., Fan, P., Qin, D., Wang, K., Cheng, N., and Letaief, K. B. Large Language Model-Based Task Offloading and Resource Allocation for Digital Twin Edge Computing Networks. IEEE Trans. Mobile Comput., 25(7), Jul. 2026.",
    "links": []
  },
  {
    "id": "611-split-ft",
    "articleNo": "611",
    "articleDate": "2026-06-11",
    "order": 29,
    "title": "Split Fine-Tuning：拆分 LLM + 激活压缩 + 双时间尺度资源管理",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE JSTSP",
    "venueGroup": "IEEE JSTSP",
    "paperYear": "2025",
    "paperName": "Split Fine-Tuning for Large Language Models in Wireless Networks",
    "authors": "Songge Zhang, Guoliang Cheng, Wen Wu, Xinyu Huang, Lingyang Song, Xuemin Shen",
    "cover": "assets/cover-611.png",
    "topics": [
      "fine-tuning",
      "resource",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "拆分微调",
      "LoRA",
      "资源管理"
    ],
    "keywords": [
      "Split Learning",
      "LoRA微调",
      "激活压缩",
      "Augmented Lagrangian",
      "SQP",
      "双时间尺度"
    ],
    "summary": "将 LLM 拆分到设备端和服务端、用 Top-K 稀疏+随机量化+无损编码级联压缩中间激活、通过 Augmented Lagrangian + SQP 双时间尺度求解 MINLP。",
    "problem": "移动设备显存不足运行完整 LLM，拆分后中间激活通信量可达 2.81GB/epoch。",
    "method": "SFT 拆分 Transformer 层+并行设备端训练，Top-K 稀疏→随机量化→Golomb 编码压缩，P→P1(AL)+P2(SQP)双时间尺度分解求解。",
    "takeaway": "拆分+压缩+双时间尺度优化的组合是解决移动端 LLM 微调瓶颈的系统方案。PL 条件下的收敛上界与压缩参数之间的定量关系仍是开放问题。",
    "citation": "Zhang, S., Cheng, G., Wu, W., Huang, X., Song, L., and Shen, X. Split Fine-Tuning for Large Language Models in Wireless Networks. IEEE J. Sel. Topics Signal Process., 19(7), Oct. 2025.",
    "links": []
  },
  {
    "id": "614-cmab-stackelberg",
    "articleNo": "614",
    "articleDate": "2026-06-14",
    "order": 30,
    "title": "CMAB + Stackelberg：联邦学习客户端质量发现与收敛保证激励",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Learning to Incentivize: Convergence-Guaranteed Federated Learning via Client Quality Discovery",
    "authors": "Jiajun Wang, Jianxiong Guo, Juncheng Wang, Xingjian Ding, Deying Li, Weili Wu",
    "cover": "assets/cover-614.png",
    "topics": [
      "resource",
      "data-heterogeneity",
      "fine-tuning"
    ],
    "topicLabels": [
      "CMAB",
      "Stackelberg",
      "激励机制"
    ],
    "keywords": [
      "客户端选择",
      "数据质量",
      "梯度差异",
      "CMAB",
      "Stackelberg博弈",
      "FL收敛",
      "激励机制"
    ],
    "summary": "梯度差异 δ_i^t(理论等价 EMD)度量数据质量→CMAB 在线选择高质量客户端→FL 收敛上界嵌入 Stackelberg 效用函数→逆向归纳+KKT 证明非凸均衡存在唯一。",
    "problem": "聚合器无法评估客户端数据质量，高质量客户端缺乏贡献数据的激励，现有激励机制不与 FL 收敛理论挂钩。",
    "method": "CUCB 探索-利用选择客户端，Stackelberg 博弈中聚合器效用嵌入收敛上界，逆向归纳+KKT 条件证明均衡存在唯一(跟随者闭式+领导者 Newton 法)。",
    "takeaway": "三层理论(bandit regret + FL convergence + game equilibrium)通过 δ_i^t 接口变量耦合。非凸均衡的证明路径比闭式解本身更有方法论迁移价值。",
    "citation": "Wang, J., Guo, J., Wang, J., Ding, X., Li, D., and Wu, W. Learning to Incentivize: Convergence-Guaranteed Federated Learning via Client Quality Discovery. IEEE Trans. Mobile Comput., 25(5), pp. 6767-6783, May 2026.",
    "links": []
  },
  {
    "id": "617-fedkd",
    "articleNo": "617",
    "articleDate": "2026-06-17",
    "order": 31,
    "title": "FedKD：Tucker 张量分解 + 对抗蒸馏，大模型与小模型如何联合联邦微调",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "FedKD: A Fine-Grained Parameter-Efficient Federated Co-Tuning Framework With Knowledge Decoupling for Large and Small Foundation Models",
    "authors": "Min Gao, Haifeng Zheng, Jiayuan Lin, Xinxin Feng, Youjia Chen",
    "cover": "assets/cover-617.png",
    "topics": [
      "fine-tuning",
      "resource",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "FedFM",
      "Tucker",
      "知识解耦"
    ],
    "keywords": [
      "Tucker分解",
      "知识解耦",
      "对抗蒸馏",
      "云边协同",
      "模型异构",
      "PTLoRA",
      "KDMD"
    ],
    "summary": "perTucker 张量分解显式分离全局/局部知识（layer-sharing 保跨层一致性）→ KDMD 两阶段对抗蒸馏隐式解耦（判别器 + GRL 过滤节点特有知识）→ 同时解决模型异构（云大边小）和数据异构（模态+类别）",
    "problem": "FedFM 面临模型异构（云大边小）和数据异构的双重挑战。FedAvg 失效（参数不共享），知识蒸馏传递纠缠知识（通用+节点特有+噪声）反而恶化泛化。",
    "method": "PTLoRA 将 L 层权重堆叠为三维张量，perTucker 分解为全局+局部组件（layer-sharing 保一致性）。KDMD：边→云对抗蒸馏（判别器 D + GRL 过滤节点特有知识），云→边 KL 蒸馏弥补模型差距。三块交替优化，backbone 全程冻结。",
    "takeaway": "FedKD 的本质是把 FedFM 的聚合从参数空间对齐（FedAvg）切换到知识空间对齐（蒸馏），对抗判别器过滤是使得知识解耦可行的关键——这可能是异构联邦的标配方案。",
    "citation": "Gao, M., Zheng, H., Lin, J., Feng, X., and Chen, Y. FedKD: A Fine-Grained Parameter-Efficient Federated Co-Tuning Framework With Knowledge Decoupling for Large and Small Foundation Models. IEEE Trans. Mobile Comput., Early Access, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/Aprilmin/FedKD"
      }
    ]
  },
  {
    "id": "618-dybap",
    "articleNo": "618",
    "articleDate": "2026-06-18",
    "order": 32,
    "title": "DyBAP：动态批处理 + 自适应划分——端-边-云三级 LLM 推理部署",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Joint Optimization of Dynamic Batching and Adaptive Partitioning for Distributed LLMs Inference in Mobile Edge Computing",
    "authors": "Tong Zheng, Yuanguo Bi, Guangjie Han, Tianao Xiang, Lexi Xu, Qiang He, Liang Zhao",
    "cover": "assets/cover-618.png",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "LLM推理",
      "边缘部署",
      "MARL"
    ],
    "keywords": [
      "LLM推理",
      "动态批处理",
      "自适应划分",
      "MARL",
      "Pipeline并行",
      "端边云协作"
    ],
    "summary": "GPU 幂律拟合 + CPU Amdahl 修正建模计算延迟→动态批融合自适应控制 batch→MARL 逐 block 决策→延迟-17.94%，内存-11.12%。",
    "problem": "LLM 边缘推理：batch size 悖论、block 分配 NP-hard、移动性使问题在线化。",
    "method": "动态批融合（效益-成本在线决策）+ MARL 块感知分区（POMDP+移动感知+渐进信用分配+PPO/GAE）。",
    "takeaway": "batch size 和 partition 耦合——先松弛内存约束再优化延迟的分层策略在高维整数规划中实用。MARL 替代 MILP 是移动场景的合理选择。",
    "citation": "Zheng, T., Bi, Y., Han, G., Xiang, T., Xu, L., He, Q., and Zhao, L. DyBAP: Joint Optimization of Dynamic Batching and Adaptive Partitioning for Distributed LLMs Inference in MEC. IEEE Trans. Mobile Comput., 25(6), pp.8747-8763, Jun. 2026.",
    "links": []
  },
  {
    "id": "619-coopllm-cache",
    "articleNo": "619",
    "articleDate": "2026-06-18",
    "order": 33,
    "title": "CoopLLM-Cache：LLM 做多基站协作缓存——SFT+GRPO 两阶段对齐 + 零样本迁移",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Cooperative Edge Caching with Large Language Model in Wireless Networks",
    "authors": "Ning Yang, Wentao Wang, Lingtao Ouyang, Haijun Zhang",
    "cover": "assets/cover-619.png",
    "topics": [
      "resource",
      "intro"
    ],
    "topicLabels": [
      "LLM决策",
      "边缘缓存",
      "GRPO"
    ],
    "keywords": [
      "LLM Agent",
      "边缘缓存",
      "SFT",
      "GRPO",
      "冻结轨迹评估",
      "零样本迁移"
    ],
    "summary": "LLM 作多基站协作缓存控制器：状态→文本 prompt→结构化替换指令→严格解析校验。SFT 专家轨迹+GRPO 机会感知奖励→命中率达穷举 98.9%(0.610 vs 0.617)，零样本迁移四维度。",
    "problem": "多基站缓存决策耦合、DRL 换场景必重训、文本接口天然支持变长输入。",
    "method": "SFT(QLoRA r=64, 仅满缓存样本)→GRPO(前瞻价值 H_H + Delta 增益 + 格式/机会惩罚 + 组内归一化)。Qwen2.5-7B-Instruct。",
    "takeaway": "LLM 替代 DRL 的根源是文本接口的输入结构不变性而非推理能力差异。SFT 提供语法后 GRPO 才能生效——非法率零→非零 Delta 信号。",
    "citation": "Yang, N., Wang, W., Ouyang, L., and Zhang, H. Cooperative Edge Caching with Large Language Model in Wireless Networks. IEEE Trans. Mobile Comput., Early Access, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/gracefulning/CoopLLM-Cache"
      }
    ]
  },
  {
    "id": "620-lyapunov-qmix",
    "articleNo": "620",
    "articleDate": "2026-06-19",
    "order": 34,
    "title": "Lyapunov + QMIX：细粒度逐层划分 + 多智能体边缘推理加速",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Adaptive Inference Acceleration with Fine-Grained Model Partitioning for Mobile Edge Intelligence",
    "authors": "Peng Wang, Long Huang, Wen Sun, Yi Yang, Dusit Niyato, Dapeng Oliver Wu",
    "cover": "assets/cover-620.png",
    "topics": [
      "resource",
      "fine-tuning"
    ],
    "topicLabels": [
      "Lyapunov",
      "QMIX",
      "推理加速"
    ],
    "keywords": [
      "Lyapunov优化",
      "QMIX",
      "细粒度划分",
      "多智能体RL",
      "队列稳定",
      "推理卸载"
    ],
    "summary": "逐层置信度分数 vs 阈值触发卸载→三层队列动力学→Lyapunov 漂移+惩罚(P1→P2, V=1 最优)→QMIX mixing network 协作求解→延迟降 68-72%，4 种 DNN 精度不变。",
    "problem": "DNN 推理一刀切分、队列不稳定→实时性崩溃。Lyapunov 解耦长期约束、QMIX 解决多 agent 竞争。",
    "method": "Lyapunov drift+penalty(V=1)+QMIX(mixing network 非负单调约束+经验回放+交替更新)。4 种 DNN(ResNet18/GoogleNet/AlexNet/VGG16)。",
    "takeaway": "Lyapunov+MARL 共享范式(与 610 同)。QMIX 单调性在多重耦合场景下可能不成立。精度不变意味着无法作为调度优化的信号。",
    "citation": "Wang, P., Huang, L., Sun, W., Yang, Y., Niyato, D., and Wu, D.O. Adaptive Inference Acceleration with Fine-Grained Model Partitioning for Mobile Edge Intelligence. IEEE Trans. Mobile Comput., Early Access, 2026.",
    "links": []
  },
  {
    "id": "626-aigc-stackelberg",
    "articleNo": "626",
    "articleDate": "2026-06-26",
    "order": 35,
    "title": "Stackelberg + PPO：车载边缘 AIGC 的信息不对称激励定价",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TVT",
    "venueGroup": "IEEE TVT",
    "paperYear": "2026",
    "paperName": "A Learning-Based Incentive Mechanism for Mobile AIGC Service in Vehicular Edge Computing",
    "authors": "Xiangyu Li, Honglong Chen, Zhichen Ni, Haiyang Sun, Yubin Yang, Liantao Wu, Feng Xia",
    "cover": "assets/cover-626.png",
    "topics": [
      "resource",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "AIGC",
      "Stackelberg",
      "PPO"
    ],
    "keywords": [
      "AIGC",
      "车载边缘计算",
      "Stackelberg博弈",
      "PPO",
      "信息不对称",
      "激励定价"
    ],
    "summary": "停车车辆闲置 GPU/CPU 作移动 AIGC 服务器→Stackelberg: 边服务器定(p_n,q_n)计算+通信奖励→车辆决定(f_m,n,r_m,n)→完全信息均衡唯一→PVRP(PPO)学定价, 私有参数不暴露。",
    "problem": "边服务器 AIGC 推理过载、车辆闲置算力未被利用、车辆私有参数(dwell time/算力)不愿披露。",
    "method": "多阶段 Stackelberg(计算+通信双维定价+线性配对概率 ρ_m,n=p_n/Σp_k)→PPO(Gaussian policy+Eq.46 奖励+Eq.47 学习目标)。",
    "takeaway": "AIGC 场景特有的通信回传定价 q_n 是增量。Stackelberg+PPO vs CMAB+Stackelberg(614): bandit 显式推断参数 vs PPO 隐式映射策略。",
    "citation": "Li, X., Chen, H., Ni, Z., Sun, H., Yang, Y., Wu, L., and Xia, F. A Learning-Based Incentive Mechanism for Mobile AIGC Service in Vehicular Edge Computing. IEEE Trans. Vehicular Technology, Early Access, 2026.",
    "links": []
  },
  {
    "id": "72-hybridflow",
    "articleNo": "79",
    "articleDate": "2026-07-09",
    "order": 37,
    "title": "HybridFlow：DAG分解+自适应路由——边云协作LLM推理的效费比最优",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICML",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "paperName": "HybridFlow: Resource-Adaptive Subtask Routing for Efficient Edge-Cloud LLM Inference",
    "authors": "Jiangwen Dong, Jiayu Li, Tianhang Zheng, Wanyu Lin",
    "cover": "assets/cover-79.png",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "LLM推理",
      "DAG",
      "自适应路由"
    ],
    "keywords": [
      "DAG分解",
      "自适应路由",
      "边云协作",
      "效费比",
      "0-1背包",
      "Lagrangian"
    ],
    "summary": "Planner分解查询为DAG→依赖触发并行调度→效费比建模+0-1背包+Lagrangian松弛→MLP预测(含C_used)→对偶变量自适应阈值→55.34%精度,17.48s延迟。",
    "problem": "粗粒度路由+忽略依赖=双输。CoT全串行延迟高,SoT/PASTA强行并行正确性受损。",
    "method": "EAG元prompt分解DAG+依赖触发调度+ui=qi/(ci+ε)效费比+0-1背包Lagrangian→ri=I(qi/ci>λ)+MLP预测ûi。",
    "takeaway": "0-1背包→Lagrangian→对偶变量:路由问题的优化理论分析。DAG并行度上限由planner分解质量决定。",
    "citation": "Dong, J., Li, J., Zheng, T., and Lin, W. HybridFlow: Resource-Adaptive Subtask Routing for Efficient Edge-Cloud LLM Inference. Proc. ICML, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/WanyuGroup/ICML2026_HybridFlow"
      }
    ]
  },
  {
    "id": "710-smartfed",
    "articleNo": "710",
    "articleDate": "2026-07-10",
    "order": 38,
    "title": "SMARTFED：LoRA仓库复用+秩级专家组装,联邦微调不用重训",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICML",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "paperName": "Don't Reinvent the Wheel, Just Realign the Spokes: Resource-Efficient Federated Fine-Tuning via Rank-Wise Expert Assembly",
    "authors": "Yebo Wu, Jingguang Li, Zhijiang Guo, Li Li",
    "cover": "",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "LoRA复用",
      "MoRE",
      "EEQA"
    ],
    "keywords": [
      "秩级专家",
      "LoRA仓库",
      "EEQA",
      "联邦微调",
      "ICML Spotlight"
    ],
    "summary": "LoRAHub检索已有LoRA→秩级分解M=Σr_n个专家→W_router Top-K稀疏激活(唯一可训练参)→EEQA按矩阵重要性自适应配额→+13.82%,3.95x加速,31.47x通信降低。",
    "problem": "标准联邦LoRA从零训练数百轮通信。开源社区已有海量LoRA模块可复用。",
    "method": "MoRE秩级分解(Eq.5)+Top-K路由(Eq.6-8)+s_Em=1-cos重要性(Eq.4)+α_j softmax配额(Eq.9-10)+Algorithm 1两阶段重分配。",
    "takeaway": "从训练到组装:LoRA说不要训练全量,SMARTFED说不要训练LoRA——低秩的平方策略。",
    "citation": "Wu, Y., Li, J., Guo, Z., and Li, L. Don't Reinvent the Wheel. Proc. ICML (Spotlight), 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/benmagnifico/SmartFed"
      }
    ]
  },
  {
    "id": "712-hetcpflora",
    "articleNo": "712",
    "articleDate": "2026-07-12",
    "order": 39,
    "title": "Het-CPFLoRA：LoRA列/行解耦+SVD聚合,单适配器实现异构个性化联邦微调",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICML",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "paperName": "Heterogeneous Customizable Personalized Federated Fine-Tuning Approach for Large Language Models",
    "authors": "Xin Tong, Baojiang Cui",
    "cover": "",
    "topics": [
      "fine-tuning",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "个性化FL",
      "LoRA解耦",
      "SVD"
    ],
    "keywords": [
      "LoRA解耦",
      "个性化联邦学习",
      "SVD聚合",
      "OOD推理",
      "异构客户端"
    ],
    "summary": "BA=B_sA_s+B_pA_p列/行解耦→切分比例ρ自定义个性化强度→单适配器消除双适配器冲突→满秩展开+SVD压缩聚合→OOD困惑度动态加权→+13.09%个性化,+1.91%泛化。",
    "problem": "双适配器交替训练泛化/个性化目标冲突。不同客户端对个性化需求异构(医疗vs教育)。",
    "method": "LoRA矩阵列/行解耦+ρ比例控制+满秩展开W_s=B_sA_s+SVD压缩+OOD perplexity动态加权。",
    "takeaway": "LoRA解耦的第三种维度(column/row):与617(Tucker跨层)、710(rank级)构成完整矩阵。参数解耦先于目标解耦的策略。",
    "citation": "Tong, X. and Cui, B. Heterogeneous Customizable Personalized Federated Fine-Tuning Approach for Large Language Models. Proc. ICML, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/tongxin-tx/Het-CPFLoRA"
      }
    ]
  },
  {
    "id": "627-prince",
    "articleNo": "627",
    "articleDate": "2026-06-27",
    "order": 40,
    "title": "PRINCE：多租户 SFL + 拥堵博弈，FM 微调的收敛界驱动激励定价",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE/ACM TON",
    "venueGroup": "IEEE/ACM TON",
    "paperYear": "2026",
    "paperName": "Incentivizing Multi-Tenant Split Federated Learning for Foundation Models at the Network Edge",
    "authors": "Songyuan Li, Jia Hu, Geyong Min, Haojun Huang",
    "cover": "",
    "topics": [
      "fine-tuning",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "多租户SFL",
      "拥堵博弈",
      "Stackelberg"
    ],
    "keywords": [
      "多租户SFL",
      "拥堵博弈",
      "Stackelberg均衡",
      "去偏聚合",
      "收敛上界",
      "PRINCE"
    ],
    "summary": "多租户SFL+去偏聚合(参与频率逆加权)+SFL收敛上界(量化q_i,j边际贡献)+拥堵博弈+Stackelberg均衡→四种FM(LLaMA/BERT/ViT/Whisper)加速最高3.07x。",
    "problem": "多租户SFL:独立设备参与导致FM偏置、设备贡献事前不可知、租户间设备竞争。",
    "method": "去偏聚合+收敛上界+拥堵博弈(势博弈有限改进性质)+多领导者多跟随者Stackelberg+PRINCE去中心化算法。",
    "takeaway": "先bound再定价的完整闭环。拥堵博弈势函数天然保证均衡存在+better-response收敛。",
    "citation": "Li, S., Hu, J., Min, G., and Huang, H. PRINCE: Incentivizing Multi-Tenant SFL for Foundation Models at the Network Edge. IEEE/ACM Trans. Networking, 34, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/songyuanli/AERIA"
      }
    ]
  },
  {
    "id": "628-prillm",
    "articleNo": "628",
    "articleDate": "2026-06-28",
    "order": 41,
    "title": "PriLLM：LLM路由定价——Stackelberg+数据标定+深度聚合,>95%最优利润",
    "type": "论文精读",
    "level": "进阶",
    "venue": "AAAI",
    "venueGroup": "AAAI",
    "paperYear": "2026",
    "paperName": "Pricing Online LLM Services with Data-Calibrated Stackelberg Routing Game",
    "authors": "Zhendong Guo, Wenchao Bai, Jiahui Jin",
    "cover": "",
    "topics": [
      "intro",
      "resource"
    ],
    "topicLabels": [
      "LLM路由",
      "Stackelberg",
      "深度聚合"
    ],
    "keywords": [
      "LLM路由",
      "Stackelberg博弈",
      "数据标定",
      "深度聚合",
      "OpenRouter",
      "PriLLM"
    ],
    "summary": "LLM路由平台Stackelberg博弈→Phase1数据标定学用户偏好(R^2=0.8982)→Phase2深度聚合网络压缩MPEC(O(K^m)→O(K))→>95%最优利润,<5%计算时间。",
    "problem": "LLM路由市场动态定价:NP-hard MPEC,用户偏好不可观测,实时性要求。",
    "method": "用户侧拥塞博弈Ci(Eq.1)+势函数Φ(F)(Eq.4-5)+Theorem1均衡唯一+Phase1 OpenRouter数据标定θ+Phase2深度聚合网络。",
    "takeaway": "势博弈+数据标定+深度聚合的三层架构。user-perceived value b_j从数据中学习而非手工设定。",
    "citation": "Guo, Z., Bai, W., and Jin, J. PriLLM: Pricing Online LLM Services with Data-Calibrated Stackelberg Routing Game. Proc. AAAI, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/luck-seu/PriLLM"
      }
    ]
  },
  {
    "id": "629-keepkv",
    "articleNo": "629",
    "articleDate": "2026-06-29",
    "order": 42,
    "title": "KeepKV：单步无损KV Cache压缩,Electoral Votes+ZIP-Merging",
    "type": "论文精读",
    "level": "进阶",
    "venue": "AAAI",
    "venueGroup": "AAAI",
    "paperYear": "2026",
    "paperName": "KeepKV: Achieving Periodic Lossless KV Cache Compression for Efficient LLM Inference",
    "authors": "Yuxuan Tian, Zihan Wang, Yebo Peng et al.",
    "cover": "",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "KV Cache",
      "无损压缩",
      "Attention Sag"
    ],
    "keywords": [
      "KV Cache",
      "无损压缩",
      "Electoral Votes",
      "ZIP-Merging",
      "Attention Sag",
      "LLM推理"
    ],
    "summary": "凸组合merging→Attention Sag→Electoral Votes(修正分数权重)+ZIP-Merging(对数缩放kr)→单步无损+EMA多步扩展→10%预算维持质量,吞吐>2x。",
    "problem": "KV cache增长到320GB(LLaMA3-70B),eviction永久丢失信息,merging有Attention Sag。",
    "method": "Electoral Votes(p_r=p_e+p_c)+ZIP-Merging(对数缩放k_r,动态w_e=p_e s_e^t)+EMA预测s_t^i+周期性外存刷新。",
    "takeaway": "KV Cache压缩从heuristic到guaranteed的方法论升级。单步无损→多步有界的理论保证。",
    "citation": "Tian, Y., Wang, Z., Peng, Y. et al. KeepKV: Achieving Periodic Lossless KV Cache Compression. Proc. AAAI, 2026.",
    "links": [
      {
        "label": "Code",
        "url": "https://github.com/kkvcache/KeepKV"
      }
    ]
  },
  {
    "id": "1030-tz-llm",
    "articleNo": "1030",
    "articleDate": "2026-10-30",
    "order": 43,
    "title": "TZ-LLM：大模型在设备上运行，如何保护模型参数？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "EuroSys",
    "venueGroup": "EuroSys",
    "paperYear": "2026",
    "paperName": "TZ-LLM: Protecting On-Device Large Language Models with Arm TrustZone",
    "authors": "Xunjie Wang",
    "cover": "assets/cover-1030-tz-llm.png",
    "topics": [
      "security",
      "edge-inference"
    ],
    "topicLabels": [
      "可信执行环境",
      "端侧推理"
    ],
    "keywords": [
      "Arm TrustZone",
      "模型保护",
      "NPU"
    ],
    "summary": "端侧大模型部署需要保护模型参数，同时兼顾可信执行环境的内存限制和推理效率。",
    "problem": "可信内存有限，模型执行和加速器访问带来额外开销。",
    "method": "结合 Arm TrustZone 与分阶段处理，协调可信内存和 NPU 计算。",
    "takeaway": "端侧安全设计需要同时考虑保护边界、内存约束与硬件加速。",
    "citation": "Xunjie Wang et al. TZ-LLM: Protecting On-Device Large Language Models with Arm TrustZone. EuroSys, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3767295.3769334"
      }
    ]
  },
  {
    "id": "1031-exomem",
    "articleNo": "1031",
    "articleDate": "2026-10-31",
    "order": 44,
    "title": "ExoMem：64GB 设备如何运行 72B 模型？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "ExoMem: OS-Governed Memory for Local Large-LLM Inference on Mobile Edge Devices",
    "authors": "Jun You",
    "cover": "assets/cover-1031-exomem.png",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "内存管理"
    ],
    "keywords": [
      "按层加载",
      "操作系统",
      "边缘设备"
    ],
    "summary": "让操作系统管理权重内存生命周期，在有限内存下运行更大的模型。",
    "problem": "框架缓存池和隐式拷贝可能阻碍内存及时回收，导致按层加载仍然内存不足。",
    "method": "框架负责计算，由操作系统管理权重内存，将暂不用的权重变为可回收且可能复用的状态。",
    "takeaway": "能够运行不等于实时：论文中 64GB 设备运行 72B 模型的生成速度很慢。",
    "citation": "Jun You et al. ExoMem: OS-Governed Memory for Local Large-LLM Inference on Mobile Edge Devices. MobiCom, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3795866.3844471"
      },
      {
        "label": "代码",
        "url": "https://github.com/ExoMem-repository/Code"
      }
    ]
  },
  {
    "id": "1101-prism",
    "articleNo": "1101",
    "articleDate": "2026-11-01",
    "order": 45,
    "title": "Prism：不做反向传播，手机如何微调大模型？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "Prism: Efficient Zeroth-Order Fine-Tuning for On-Device LLMs",
    "authors": "Yongjian Fu",
    "cover": "assets/cover-1101-prism.png",
    "topics": [
      "ondevice-tuning",
      "resource"
    ],
    "topicLabels": [
      "端侧微调",
      "零阶优化"
    ],
    "keywords": [
      "手机",
      "前向计算",
      "随机扰动"
    ],
    "summary": "通过零阶优化减少反向传播带来的训练内存负担，并优化端侧微调效率。",
    "problem": "免反向传播后，扰动生成和多次前向计算仍可能成为瓶颈。",
    "method": "从扰动生成、前向精度和方向筛选三个方面优化零阶微调。",
    "takeaway": "免反向传播并不意味着没有计算成本，需要联合优化整个前向流程。",
    "citation": "Yongjian Fu et al. Prism: Efficient Zeroth-Order Fine-Tuning for On-Device LLMs. MobiCom, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3795866.3844151"
      }
    ]
  },
  {
    "id": "1102-npugen",
    "articleNo": "1102",
    "articleDate": "2026-11-02",
    "order": 46,
    "title": "NPUGen：让 NPU 帮忙应对端侧长上下文 KV Cache",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "NPUGen: NPU as KV Generator for Stable Long-Context Mobile LLM Inference",
    "authors": "Kun Wang",
    "cover": "assets/cover-1102-npugen.png",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "KV Cache"
    ],
    "keywords": [
      "长上下文",
      "NPU",
      "缓存重建"
    ],
    "summary": "利用 NPU 重建所需 KV，缓解长上下文场景下的缓存读取瓶颈。",
    "problem": "长上下文的 KV Cache 占用大量内存，零散的闪存读取可能造成卡顿。",
    "method": "在论文针对的 CPU/GPU 解码流程中，利用相对空闲的 NPU 从隐藏状态重建 KV。",
    "takeaway": "缓存卸载方案应权衡存储读取与异构计算的成本。",
    "citation": "Kun Wang et al. NPUGen: NPU as KV Generator for Stable Long-Context Mobile LLM Inference. MobiCom, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3795866.3844480"
      }
    ]
  },
  {
    "id": "1103-cfmoe",
    "articleNo": "1103",
    "articleDate": "2026-11-03",
    "order": 47,
    "title": "CFMoE：端侧 MoE 如何减少专家加载和内存压力？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "CFMoE: Cache-Friendly Mixture of Experts Model Serving System on Edge Devices",
    "authors": "Haoyu Zhang",
    "cover": "assets/cover-1103-cfmoe.png",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "MoE"
    ],
    "keywords": [
      "专家缓存",
      "路由局部性",
      "闪存"
    ],
    "summary": "联合设计专家路由和缓存策略，降低边缘设备上的 MoE 服务资源开销。",
    "problem": "专家虽然稀疏激活，但频繁在闪存和内存之间加载仍会产生等待。",
    "method": "通过离线微调改善路由局部性，并针对不同推理阶段设计缓存策略。",
    "takeaway": "MoE 的端侧效率同时受计算稀疏性和专家访问模式影响。",
    "citation": "Haoyu Zhang et al. CFMoE: Cache-Friendly Mixture of Experts Model Serving System on Edge Devices. MobiCom, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3795866.3844455"
      },
      {
        "label": "代码",
        "url": "https://github.com/CFMoE/CFMoE.github.io"
      }
    ]
  },
  {
    "id": "1104-heimdallm",
    "articleNo": "1104",
    "articleDate": "2026-11-04",
    "order": 48,
    "title": "HeimdaLLM：手机做前向计算，云端怎样帮助联邦微调？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "KDD",
    "venueGroup": "KDD",
    "paperYear": "2026",
    "paperName": "HeimdaLLM: Efficient Cloud-assisted Federated Fine-tuning with Zeroth-Order Rectification for LLMs",
    "authors": "He Sun",
    "cover": "assets/cover-1104-heimdallm.png",
    "topics": [
      "ondevice-tuning",
      "collaboration",
      "fine-tuning"
    ],
    "topicLabels": [
      "云端协同",
      "联邦微调"
    ],
    "keywords": [
      "零阶优化",
      "云端辅助",
      "流水线"
    ],
    "summary": "通过云端引导修正客户端的零阶优化方向，协调设备和云端资源。",
    "problem": "端侧零阶训练降低内存压力，但随机方向可能导致收敛效率低。",
    "method": "客户端进行零阶优化，辅助云利用同领域数据提供引导，并结合流水线与传输控制。",
    "takeaway": "设备与云端分工时，还需要控制额外传输和内存开销。",
    "citation": "He Sun et al. HeimdaLLM: Efficient Cloud-assisted Federated Fine-tuning with Zeroth-Order Rectification for LLMs. KDD, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3770855.3817661"
      }
    ]
  },
  {
    "id": "1105-mobiedit",
    "articleNo": "1105",
    "articleDate": "2026-11-05",
    "order": 49,
    "title": "MobiEdit：手机上的 AI 怎样记住新信息？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICLR",
    "venueGroup": "ICLR",
    "paperYear": "2026",
    "paperName": "MobiEdit: Resource-efficient Knowledge Editing for Personalized On-device LLMs",
    "authors": "Zhenyan Lu",
    "cover": "assets/cover-1105-mobiedit.png",
    "topics": [
      "ondevice-tuning",
      "resource"
    ],
    "topicLabels": [
      "端侧微调",
      "知识编辑"
    ],
    "keywords": [
      "个性化",
      "前向估计",
      "量化"
    ],
    "summary": "面向手机上的个性化知识编辑，减少反向传播与训练资源开销。",
    "problem": "每次更新一条事实都进行完整微调成本高，传统知识编辑也可能依赖反向传播。",
    "method": "使用前向梯度估计，并结合量化、提前停止和中间结果复用。",
    "takeaway": "知识编辑关注具体事实的更新，不能直接等同于完整模型微调。",
    "citation": "Zhenyan Lu et al. MobiEdit: Resource-efficient Knowledge Editing for Personalized On-device LLMs. ICLR, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/2b35d186908df6fa14a51ba1cae9dc4e-Abstract-Conference.html"
      }
    ]
  },
  {
    "id": "1106-fwdllm-plus",
    "articleNo": "1106",
    "articleDate": "2026-11-06",
    "order": 50,
    "title": "FwdLLM+：多台设备如何只做前向计算协同微调？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "FwdLLM+: Accelerating Forward-Only FedLLM With Low-Rank Perturbations",
    "authors": "Chen Peng",
    "cover": "assets/cover-1106-fwdllm-plus.png",
    "topics": [
      "ondevice-tuning",
      "collaboration",
      "fine-tuning"
    ],
    "topicLabels": [
      "联邦微调",
      "零阶优化"
    ],
    "keywords": [
      "低秩扰动",
      "前向训练",
      "设备协同"
    ],
    "summary": "在联邦前向式大模型训练中引入低秩扰动，降低优化和通信开销。",
    "problem": "设备资源有限，随机扰动得到的更新方向也可能波动较大。",
    "method": "在 FwdLLM 基础上结合低秩扰动和联邦聚合。",
    "takeaway": "多设备训练需要同时考虑客户端计算、通信与优化方向质量。",
    "citation": "Chen Peng et al. FwdLLM+: Accelerating Forward-Only FedLLM With Low-Rank Perturbations. IEEE TMC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3672496"
      }
    ]
  },
  {
    "id": "1107-cosei",
    "articleNo": "1107",
    "articleDate": "2026-11-07",
    "order": 51,
    "title": "CoSEI：一台设备装不下的大模型，多台设备如何协同推理？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Scaling LLMs Via Collaboration: Efficient LLM Inference Across Resource-Constrained Devices",
    "authors": "Fei Zeng",
    "cover": "assets/cover-1107-cosei.png",
    "topics": [
      "edge-inference",
      "collaboration",
      "resource"
    ],
    "topicLabels": [
      "多设备协同",
      "端侧推理"
    ],
    "keywords": [
      "分布式推理",
      "模型切分",
      "设备同步"
    ],
    "summary": "把资源受限设备联合起来，共同执行一个大模型的推理。",
    "problem": "模型切分后，通信、同步等待和负载不均可能抵消协同收益。",
    "method": "联合考虑算子划分与设备同步，并在 llama.cpp 上实现原型。",
    "takeaway": "设备数量增加并不必然加速，模型划分与通信代价需要一起评估。",
    "citation": "Fei Zeng et al. Scaling LLMs Via Collaboration: Efficient LLM Inference Across Resource-Constrained Devices. IEEE TMC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3733238"
      }
    ]
  },
  {
    "id": "1108-hfedmoe",
    "articleNo": "1108",
    "articleDate": "2026-11-08",
    "order": 52,
    "title": "HFedMoE：资源不同的设备怎样协同微调 MoE？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "HFedMoE: Resource-aware Heterogeneous Federated Learning with Mixture-of-Experts",
    "authors": "Zihan Fang",
    "cover": "assets/cover-1108-hfedmoe.png",
    "topics": [
      "collaboration",
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "多设备协同",
      "MoE"
    ],
    "keywords": [
      "联邦学习",
      "异构资源",
      "专家选择"
    ],
    "summary": "让资源异构的设备参与 MoE 联邦训练，并处理各设备专家选择不一致的问题。",
    "problem": "设备算力和本地数据不同，专家选择与服务器聚合都面临挑战。",
    "method": "评估专家重要性，按设备资源选择专家，并区别聚合专家和门控网络。",
    "takeaway": "资源异构与数据异构需要联合考虑；论文包含仿真和设备原型评估。",
    "citation": "Zihan Fang et al. HFedMoE: Resource-aware Heterogeneous Federated Learning with Mixture-of-Experts. IEEE TMC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3725213"
      }
    ]
  },
  {
    "id": "1110-sail",
    "articleNo": "1109",
    "articleDate": "2026-11-09",
    "order": 53,
    "title": "SAIL：大模型开头、小模型续写，端云协同能只交接一次吗？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiSys",
    "venueGroup": "MobiSys",
    "paperYear": "2026",
    "paperName": "SAIL: Redesigning Collaborative Language Inference with a Single Server-to-Mobile Handoff",
    "authors": "Gibum Park",
    "cover": "assets/cover-1110-sail.jpg",
    "topics": [
      "edge-inference",
      "resource",
      "collaboration"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "keywords": [
      "SAIL",
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "summary": "已有端云协作方式可以让设备与服务器共同生成，但如果在生成过程中反复交换数据、等待对方确认，网络延迟就会不断累积。",
    "problem": "手机本地的小模型响应快，但遇到复杂推理问题时，回答质量可能不够；服务器上的大模型通常更强，却需要等待网络和远端计算。能不能让两个模型分工，既保留一部分大模型能力，又减少交互等待？",
    "method": "SAIL 提出另一种分工：服务器大模型先生成一段开头，再把这段前缀交给设备上的小模型，由小模型继续完成后续内容。 作者围绕什么时候交接、等待期间设备做什么、网络变化时怎样调整，设计了一套协作机制。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Gibum Park et al., “SAIL: Redesigning Collaborative Language Inference with a Single Server-to-Mobile Handoff,” MobiSys, 2026.",
    "links": []
  },
  {
    "id": "1111-e2llm",
    "articleNo": "1110",
    "articleDate": "2026-11-10",
    "order": 54,
    "title": "E²LLM：多台边缘设备一起写答案，怎样分工才更快？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "E²LLM: Structure-Guided Efficient Inference for LLMs in Distributed Edge-IoT Environments",
    "authors": "Xingyu Feng",
    "cover": "assets/cover-1111-e2llm.jpg",
    "topics": [
      "edge-inference",
      "resource",
      "collaboration"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "keywords": [
      "E2LLM",
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "summary": "如果让手机、树莓派或边缘网关独自回答复杂问题，它可能需要很长时间处理输入，再逐个生成输出。只把输入交给一台边缘服务器，又可能无法充分利用周围设备的算力。",
    "problem": "上次介绍的 CoSEI 把模型内部的算子切开，分给多台设备协同执行。这次换一种思路：不把同一个模型的每一步计算拆给大家，而是先把回答拆成几个部分，让多台设备分别生成。",
    "method": "E²LLM 的做法是：先由边缘端的大模型规划回答结构，再为各部分准备上下文，让多台设备上的小模型并行生成，最后把结果合起来。这里真正要解决的不只是“把任务分出去”，还包括回答能不能拆、不同模型的缓存能不能接上，以及传输开销会不会抵消并行收益。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Xingyu Feng et al., “E²LLM: Structure-Guided Efficient Inference for LLMs in Distributed Edge-IoT Environments,” IEEE Transactions on Mobile Computing, 2026.",
    "links": []
  },
  {
    "id": "1109-defrag",
    "articleNo": "1111",
    "articleDate": "2026-11-11",
    "order": 55,
    "title": "DEFRAG：单个小模型知识不够，多台边缘设备能一起回答吗？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "From Cloud to Crowd: Democratizing LLM Service With Decentralized Edge Collaboration for RAG",
    "authors": "Jiaxing Li",
    "cover": "assets/cover-1109-defrag.jpg",
    "topics": [
      "edge-inference",
      "resource",
      "collaboration"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "keywords": [
      "DEFRAG",
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "summary": "检索增强生成，也就是 RAG，提供了一条思路：先找到相关资料，再把资料和问题一起交给模型回答。 可如果知识分别存放在不同设备上，每台设备又只有有限存储和不同算力，系统该去哪检索、让谁生成？",
    "problem": "在手机或边缘网关上运行小模型，能把一部分计算留在本地，但小模型参数有限，对专业问题和新知识的覆盖也可能不足。把问题全部发给云端大模型可以提高能力，却会带来网络依赖和服务成本。",
    "method": "DEFRAG 将多台边缘设备组织起来，共享知识并提供模型服务；它同时考虑检索内容、生成模型和资源开销，尝试在回答质量与成本之间作选择。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Jiaxing Li et al., “From Cloud to Crowd: Democratizing LLM Service With Decentralized Edge Collaboration for RAG,” IEEE Transactions on Mobile Computing, 2026.",
    "links": []
  },
  {
    "id": "1113-leanstream",
    "articleNo": "1112",
    "articleDate": "2026-11-12",
    "order": 56,
    "title": "LeanStream：内存装不下大模型，怎样边读取边推理？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "LeanStream: A Speculate-and-Refine Streaming Framework for Efficient on-Device LLM Inference",
    "authors": "Renyuan Liu",
    "cover": "assets/cover-1113-leanstream.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "LeanStream",
      "端侧推理",
      "资源优化"
    ],
    "summary": "能否提前预测下一步需要哪些权重，一边计算一边读取？预测太早，掌握的信息不充分，可能读错；等计算完全结束再预测，结果虽然更及时，读取又很难和当前计算重叠。",
    "problem": "手机或边缘设备运行大模型时，内存装不下全部权重，一个直接办法是把部分权重放到闪存或 SSD，需要时再读取。可是存储读取远慢于内存：如果每算一层都停下来等数据，设备的计算能力也会被浪费。",
    "method": "LeanStream 的想法是：不把预测当成一次性决定，而是在计算进行时不断利用部分结果修正读取和执行优先级。 它同时调整设备间协调方式、缓存和预测器，让这个过程尽可能轻量。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Renyuan Liu et al., “LeanStream: A Speculate-and-Refine Streaming Framework for Efficient on-Device LLM Inference,” MobiCom, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3795866.3844470"
      }
    ]
  },
  {
    "id": "1112-ll-ceiot",
    "articleNo": "1113",
    "articleDate": "2026-11-13",
    "order": 57,
    "title": "LL-CEIoT：请求越来越多，云和边缘设备怎样分工运行大模型？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "LL-CEIoT: Lightweight LLM-based Collaborative Cloud-Edge Computing for Internet of Things",
    "authors": "Md Monjurul Karim",
    "cover": "assets/cover-1112-ll-ceiot.jpg",
    "topics": [
      "edge-inference",
      "resource",
      "collaboration"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "keywords": [
      "LL-CEIoT",
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "summary": "问题不仅是“用云还是用边缘”。多个请求同时到达时，系统还要决定哪些请求先处理、能否合批、模型用多低的精度，以及设备装不下时怎样放置模型层。",
    "problem": "智能家居、传感器、语音助手不断产生请求。如果全部交给云端大模型处理，网络等待和服务器负载可能很高；如果都放在附近的边缘设备上，又可能遇到内存不足和任务排队。",
    "method": "LL-CEIoT 将这些选择放在一个云边协同框架中：先根据设备状态和任务属性确定路由与量化配置，再安排任务批次和模型层部署，尝试平衡响应时间、通信和能耗。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Md Monjurul Karim et al., “LL-CEIoT: Lightweight LLM-based Collaborative Cloud-Edge Computing for Internet of Things,” IEEE Transactions on Mobile Computing, 2026, 录用稿。论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1109/TMC.2026.3737299"
      }
    ]
  },
  {
    "id": "1114-slimcaching",
    "articleNo": "1114",
    "articleDate": "2026-11-14",
    "order": 58,
    "title": "SlimCaching：多台边缘设备放不下所有专家，MoE 怎样协同推理？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "SlimCaching: Edge Caching of Mixture-of-Experts for Distributed Inference",
    "authors": "Qian Chen",
    "cover": "assets/cover-1114-slimcaching.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "SlimCaching",
      "端侧推理",
      "资源优化"
    ],
    "summary": "前面介绍的 CFMoE 关注单台边缘设备怎样管理专家。这次讨论另一种设置：多台边缘服务器和云端共同保存专家，用户请求到来时去合适的位置调用。",
    "problem": "MoE 大模型拥有许多“专家”，生成一个 token 时通常只调用其中少数几个。但即使每次只用一小部分，设备仍然需要能够找到这些可能被选中的专家；专家总量大时，单台设备的存储很快就会不够。",
    "method": "SlimCaching 提出的问题是：边缘服务器的缓存有限，究竟应该分别保存哪些专家，才能减少多用户生成过程中的平均延迟？",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Qian Chen et al., “SlimCaching: Edge Caching of Mixture-of-Experts for Distributed Inference,” IEEE Transactions on Mobile Computing, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1109/TMC.2026.3664415"
      }
    ]
  },
  {
    "id": "1115-vlmcache",
    "articleNo": "1115",
    "articleDate": "2026-11-15",
    "order": 59,
    "title": "VLMCache：手机连续看相似画面，能不能不用每次都重新理解？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiSys",
    "venueGroup": "MobiSys",
    "paperYear": "2026",
    "paperName": "VLMCache: Efficient On-Device Vision-Language Model Inference",
    "authors": "Yinyuan Zhang",
    "cover": "assets/cover-1115-vlmcache.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "VLMCache",
      "端侧推理",
      "资源优化"
    ],
    "summary": "如果每次都把整张图重新送入视觉语言模型，设备可能反复计算同一片背景。直接缓存整张图又不够灵活：只要画面局部变了，就可能无法复用。",
    "problem": "手机视觉助手观察屏幕、摄像头分析连续画面时，相邻两次输入往往有很多相似之处：背景没有变化，变化的只是一个按钮或走过画面的人。",
    "method": "VLMCache 的思路是：把稳定的背景和变化的前景拆开，对背景保留可复用的计算结果，只对变化区域重新计算。 但前景和背景分开后，模型也会失去一些原本存在的空间关系，论文还需要解决如何把这些信息接回来。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Yinyuan Zhang et al., “VLMCache: Efficient On-Device Vision-Language Model Inference,” MobiSys, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3745756.3809243"
      }
    ]
  },
  {
    "id": "1116-mzcache",
    "articleNo": "1116",
    "articleDate": "2026-11-16",
    "order": 60,
    "title": "mzCache：切换几个手机应用后，端侧大模型为什么要重新等？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "mzCache: On-Device LLM Memory Management under Multitasking",
    "authors": "Hongseung Yu",
    "cover": "assets/cover-1116-mzcache.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "mzCache",
      "端侧推理",
      "资源优化"
    ],
    "summary": "原因可能是其他应用挤占了内存：模型权重和对话的 KV 缓存被释放或换出，回来时需要从存储读取、解压或重新计算。mzCache 针对这个真实的多任务场景，研究怎样根据内存压力逐步释放，并在下一次请求到来时尽快恢复。",
    "problem": "你在手机上和本地大模型聊天，中途切去拍照、看视频，过一会儿再回来。模型明明已经加载过，为什么再次提问时还要等很久？",
    "method": "本地推理不仅需要模型权重，还要保存历史对话形成的 KV 缓存，以避免反复处理全部上下文。对话越长，缓存通常越大。手机还要同时运行其他应用，内存不足时，系统会回收模型数据，甚至结束进程。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Hongseung Yu et al., “mzCache: On-Device LLM Memory Management under Multitasking,” MobiCom, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3795866.3844495"
      }
    ]
  },
  {
    "id": "1117-dybap",
    "articleNo": "1117",
    "articleDate": "2026-11-17",
    "order": 61,
    "title": "DyBAP：多个用户同时请求，多台边缘设备怎样分配大模型？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Joint Optimization of Dynamic Batching and Adaptive Partitioning for Distributed LLMs Inference in Mobile Edge Computing",
    "authors": "Tong Zheng",
    "cover": "assets/cover-1117-dybap.jpg",
    "topics": [
      "edge-inference",
      "resource",
      "collaboration"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "keywords": [
      "DyBAP",
      "端侧推理",
      "资源优化",
      "多设备协同"
    ],
    "summary": "DyBAP 把问题拆成两个相互关联的决定：同一模型块的请求要不要合成一批，以及下一个模型块交给哪台设备执行。 论文在端、边、云协同场景中研究这两个选择怎样影响等待和资源使用。",
    "problem": "一台设备跑不动大模型，可以把计算分给其他节点。但当多个用户同时发送请求，设备状态和网络也在变化时，固定切分方案可能很快变得不合适。",
    "method": "把模型按层或 Transformer 块分配给不同节点，可以缓解单节点资源不足。但上一块算完要传给下一块，较慢的节点和通信都可能让其他节点等待。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Tong Zheng et al., “Joint Optimization of Dynamic Batching and Adaptive Partitioning for Distributed LLMs Inference in Mobile Edge Computing,” IEEE Transactions on Mobile Computing, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1109/TMC.2026.3650838"
      }
    ]
  },
  {
    "id": "1118-sereno",
    "articleNo": "1118",
    "articleDate": "2026-11-18",
    "order": 62,
    "title": "Sereno：手机后台运行大模型，怎样不让前台应用卡顿？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "OSDI",
    "venueGroup": "OSDI",
    "paperYear": "2026",
    "paperName": "Inference in the Shadows: Taming Memory Bandwidth Contention in Mobile LLM Inference with Sereno",
    "authors": "Tong Xin",
    "cover": "assets/cover-1118-sereno.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "Sereno",
      "端侧推理",
      "资源优化"
    ],
    "summary": "Sereno 发现，在论文测试的手机中，一个关键原因是后台推理和前台应用共同使用有限的内存带宽。作者尝试让推理系统根据竞争情况主动调整执行：既为前台留出空间，也尽量保持后台生成进度。",
    "problem": "手机在后台运行大模型时，用户可能还在刷消息、看视频或玩游戏。即使大模型不显示在屏幕上，前台应用仍可能突然卡顿。",
    "method": "手机 CPU、GPU 和 NPU 虽然分工不同，但可能共享同一物理内存。大模型生成 token 时需要不断读取权重，前台绘制界面、处理视频或游戏也需要访问内存。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Tong Xin et al., “Inference in the Shadows: Taming Memory Bandwidth Contention in Mobile LLM Inference with Sereno,” OSDI, 2026. 论文",
    "links": [
      {
        "label": "论文",
        "url": "https://www.usenix.org/conference/osdi26/presentation/xin"
      }
    ]
  },
  {
    "id": "1119-crisp",
    "articleNo": "1119",
    "articleDate": "2026-11-19",
    "order": 63,
    "title": "CRISP：MoE 专家太多，边缘设备怎样少搬一点、算快一点？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiCom",
    "venueGroup": "MobiCom",
    "paperYear": "2026",
    "paperName": "CRISP: Co-designing Pruning and Scheduling for Efficient MoE Inference on Edge Servers",
    "authors": "Congwei Zhang",
    "cover": "assets/cover-1119-crisp.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "CRISP",
      "端侧推理",
      "资源优化"
    ],
    "summary": "能不能少加载一点专家权重？统一裁剪所有专家虽然直接，却可能损失常用组合的能力；简单跳过一个专家，也可能跳过了更重要的那个。",
    "problem": "MoE 模型每次只激活少量专家，但专家总数仍然很大。当显存装不下所有专家时，系统需要在运行时把它们从内存搬到 GPU；专家计算可能还没花多久，数据搬运已经让设备等了很久。",
    "method": "CRISP 根据专家组合出现的频率和组合内部的不同作用，决定每个专家使用多大计算宽度，再安排权重加载和计算重叠。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Congwei Zhang et al., “CRISP: Co-designing Pruning and Scheduling for Efficient MoE Inference on Edge Servers,” MobiCom, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3795866.3844472"
      }
    ]
  },
  {
    "id": "1120-phone-npu",
    "articleNo": "1120",
    "articleDate": "2026-11-20",
    "order": 63.5,
    "title": "一文看懂手机 NPU 跑大模型：从 CPU、内存到量化与推理，一篇补齐基础",
    "type": "入门文章",
    "level": "基础",
    "venue": "方法背景",
    "venueGroup": "方法背景",
    "paperYear": "",
    "paperName": "手机 NPU 部署预备知识",
    "authors": "Edge Intelligence Learning",
    "cover": "assets/cover-1120-phone-npu.png",
    "topics": [
      "intro",
      "edge-inference",
      "quantization"
    ],
    "topicLabels": [
      "入门",
      "端侧推理",
      "模型量化"
    ],
    "keywords": [
      "手机 NPU",
      "Roofline",
      "Prefill",
      "Decode",
      "KV Cache",
      "MLLM",
      "QNN",
      "HTP",
      "W4A16KV8"
    ],
    "summary": "手机能装下模型，为什么生成答案还是慢？从读取问题到逐字作答，沿着一次推理看 CPU、GPU、NPU 和内存分别忙些什么。",
    "problem": "芯片的峰值算力无法直接换算成每秒生成的词元数。输入长度、缓存读写、算子调度和热降频都会改变实测速度。",
    "method": "用 Roofline 分析计算与带宽的限制，再拆开 Prefill 和 Decode，结合矩阵运算、KV Cache 和量化格式，追踪 MLLM 与 QNN 如何把任务交给 HTP。",
    "takeaway": "测试前固定模型和输入输出长度，分开记录首词元延迟、生成速度和内存占用。持续运行后再看频率和温度，才能判断短时提速能否保持。",
    "citation": "Edge Intelligence Learning. 一文看懂手机 NPU 跑大模型：从 CPU、内存到量化与推理，一篇补齐基础. 2026-11-20. https://mp.weixin.qq.com/s/i3qhDuT9a0Hv1s8jtWIAJA",
    "links": []
  },
  {
    "id": "1120-kvswap",
    "articleNo": "1121",
    "articleDate": "2026-11-21",
    "order": 64,
    "title": "KVSwap：对话越来越长，边缘设备内存装不下 KV 缓存怎么办？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "MobiSys",
    "venueGroup": "MobiSys",
    "paperYear": "2026",
    "paperName": "KVSwap: Disk-aware KV Cache Offloading for Long-Context On-device Inference",
    "authors": "Huawei Zhang",
    "cover": "assets/cover-1120-kvswap.jpg",
    "topics": [
      "edge-inference",
      "resource"
    ],
    "topicLabels": [
      "端侧推理",
      "资源优化"
    ],
    "keywords": [
      "KVSwap",
      "端侧推理",
      "资源优化"
    ],
    "summary": "服务器常把 KV 从 GPU 显存移到 CPU 内存，但许多移动和嵌入式设备的 CPU、GPU 共享物理内存，换个处理器未必能真正腾出系统内存。KVSwap 将完整缓存放到存储设备，再预测每一步真正需要读取哪些部分。",
    "problem": "让模型读一份长文档或持续处理历史对话，除了模型权重，设备还要保存越来越大的 KV 缓存。模型本身能够放进内存，不代表长上下文也一定放得下。",
    "method": "自回归生成时，KV 缓存保存历史 token 的注意力键和值，避免每一步重新计算全部历史。上下文和批次增长后，缓存空间也随之增长。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Huawei Zhang et al., “KVSwap: Disk-aware KV Cache Offloading for Long-Context On-device Inference,” MobiSys, 2026. 论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3745756.3809234"
      }
    ]
  },
  {
    "id": "1122-hsplitlora",
    "articleNo": "1122",
    "articleDate": "2026-11-22",
    "order": 65,
    "title": "HSplitLoRA：设备跑不动大模型？把模型切开，再按能力分配 LoRA",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "HSplitLoRA: A Heterogeneous Split Parameter-Efficient Fine-Tuning Framework for Large Language Models",
    "authors": "Zheng Lin",
    "cover": "assets/cover-1122-hsplitlora.jpg",
    "topics": [
      "fine-tuning",
      "resource",
      "collaboration",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化",
      "多设备协同",
      "LoRA"
    ],
    "keywords": [
      "HSplitLoRA",
      "联邦微调",
      "资源优化",
      "多设备协同",
      "LoRA"
    ],
    "summary": "当设备性能差距很大时，统一的 LoRA 秩和模型切分位置可能让弱设备无法按时完成训练；允许设备使用不同秩以后，服务器又不能简单地对不同形状的矩阵直接求平均。",
    "problem": "联邦微调不要求大家把原始数据交给服务器，却仍有一道门槛：设备得先有能力参与训练。 LoRA 减少了需要更新的参数，但前向、反向计算和模型中间状态仍会占用资源。",
    "method": "HSplitLoRA 把这两个问题连在一起解决：先识别哪些权重值得训练，再按设备资源调整 LoRA 秩和切分位置，最后用拼接方式聚合异构适配器。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Zheng Lin 等，HSplitLoRA: A Heterogeneous Split Parameter-Efficient Fine-Tuning Framework for Large Language Models，IEEE TMC，2026。",
    "links": []
  },
  {
    "id": "1123-fedtunefm",
    "articleNo": "1123",
    "articleDate": "2026-11-23",
    "order": 66,
    "title": "FedTuneFM：边缘设备训不动基础模型？先压缩，再把知识对齐",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "FedTuneFM: Federated Fine-Tuning of Foundation Models for Mobile Edge Computing via Adaptive Compression and Attention Alignment",
    "authors": "Yalan Jiang, Bin Song",
    "cover": "assets/cover-1123-fedtunefm.jpg",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "FedTuneFM",
      "联邦微调",
      "资源优化"
    ],
    "summary": "但子模型删掉了部分结构，训练时看到的内部表示不再与原模型一致；不同设备压缩程度不同，彼此的更新也未必能直接对齐。压得越狠，节省的计算可能越多，更新偏差也可能越大。",
    "problem": "一个基础模型太大，不能让每台边缘设备都完整微调。一个自然想法是：服务器把它压缩成子模型，设备只训练较小的版本，再把更新交回来。",
    "method": "FedTuneFM 的回答是：在层间和层内压缩模型，动态选择值得更新的参数块，再通过多层次注意力对齐减轻压缩造成的不一致。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Yalan Jiang, Bin Song，FedTuneFM: Federated Fine-Tuning of Foundation Models for Mobile Edge Computing via Adaptive Compression and Attention Alignment，IEEE TMC，2026。论文",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3720660"
      }
    ]
  },
  {
    "id": "1124-fedfstq",
    "articleNo": "1124",
    "articleDate": "2026-11-24",
    "order": 67,
    "title": "Fed-FSTQ：联邦微调只传 LoRA 还太慢？让重要信息用更高精度",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Fed-FSTQ: Fisher-Guided Token Quantization for Communication-Efficient Federated Fine-Tuning of LLMs on Edge Devices",
    "authors": "Changyu Li",
    "cover": "assets/cover-1124-fedfstq.jpg",
    "topics": [
      "fine-tuning",
      "resource",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "keywords": [
      "FedFSTQ",
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "summary": "继续压缩更新似乎很直接：所有参数统一量化，或者只保留幅值最大的更新。但训练数据里的信息并不等价，某些少见的否定词、领域术语虽然出现得少，却可能对损失影响很大。怎样减少上行数据，又尽量保住重要信息？",
    "problem": "LoRA 让联邦微调不必上传完整大模型，但训练要进行很多轮，设备之间的网络速度也不一样。对同步训练来说，慢设备上传得太久，一整轮都要等。",
    "method": "Fed-FSTQ 从训练时的 token 敏感度入手，把它传递到适配器参数，再决定哪些坐标保留、各用多少位上传。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Changyu Li 等，Fed-FSTQ: Fisher-Guided Token Quantization for Communication-Efficient Federated Fine-Tuning of LLMs on Edge Devices，IEEE TMC，2026。论文｜预印本",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3711494"
      },
      {
        "label": "预印本",
        "url": "https://arxiv.org/abs/2604.25421"
      }
    ]
  },
  {
    "id": "1125-fedsept",
    "articleNo": "1125",
    "articleDate": "2026-11-25",
    "order": 68,
    "title": "FedSEPT：设备数据不同，还要保护隐私，联邦提示微调怎么做？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACM MM",
    "venueGroup": "ACM MM",
    "paperYear": "2026",
    "paperName": "Towards Privacy-Preserving Federated Prompt Tuning under Data Heterogeneity: A Subspace-Decomposed Expert Approach",
    "authors": "Yuhua Wang",
    "cover": "assets/cover-1125-fedsept.jpg",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "FedSEPT",
      "联邦微调",
      "资源优化"
    ],
    "summary": "一个共享提示可以跨设备传播知识，却可能把不同设备的特点过度平均；换成多个提示专家能表达更多差异，通信空间和差分隐私噪声又会随之成为负担。",
    "problem": "假设多家机构想共同适配一个视觉语言模型：有的图片更像花卉，有的主要是宠物，彼此又不愿上传原始数据。联邦提示微调允许各方只调整少量提示参数，但参数少不代表更新一定不泄露信息。",
    "method": "FedSEPT 的办法是：把每个专家拆成低秩共享部分和本地私有残差，只保护并聚合共享因子，再按样本选择如何融合专家。 本文研究的是 CLIP 类视觉语言模型的联邦提示调优，不是直接微调聊天大模型。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Yuhua Wang 等，Towards Privacy-Preserving Federated Prompt Tuning under Data Heterogeneity: A Subspace-Decomposed Expert Approach，ACM MM，2026。论文｜代码",
    "links": [
      {
        "label": "论文",
        "url": "https://arxiv.org/abs/2607.21417"
      },
      {
        "label": "代码",
        "url": "https://github.com/yuCoryx/FedSEPT"
      }
    ]
  },
  {
    "id": "1126-pfedmsf",
    "articleNo": "1126",
    "articleDate": "2026-11-26",
    "order": 69,
    "title": "pFedMSF：联邦微调视觉语言模型，哪些参数该共享，哪些该留在本地？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACM MM",
    "venueGroup": "ACM MM",
    "paperYear": "2026",
    "paperName": "Federated Parameter-Efficient Selective Fine-Tuning for Vision-Language Models via Global-Local Masking",
    "authors": "Wentao Gu",
    "cover": "assets/cover-1126-pfedmsf.jpg",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "pFedMSF",
      "联邦微调",
      "资源优化"
    ],
    "summary": "pFedMSF 提出一个更细的问题：能否直接从模型参数中选出三类位置——共享更新、本地更新和暂时冻结？ 它利用全局与本地掩码选择权重，并在训练过程中动态调整，让参数选择跟着任务变化。",
    "problem": "多台设备用自己的图片数据适配视觉语言模型时，一部分知识适合共享，另一部分却更贴近各自的数据。只训练一个统一模型，可能忽视本地特点；所有参数都各自训练，又难以高效交流。",
    "method": "这篇论文研究的是 CLIP 类视觉语言模型的联邦选择性微调，与只针对文本生成的大语言模型并不相同；共同点是都希望在资源受限的联邦场景下，用有限参数完成适配。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Wentao Gu 等，Federated Parameter-Efficient Selective Fine-Tuning for Vision-Language Models via Global-Local Masking，ACM MM，2026。论文 DOI",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1145/3767308.3836098"
      }
    ]
  },
  {
    "id": "1127-aflora",
    "articleNo": "1127",
    "articleDate": "2026-11-27",
    "order": 70,
    "title": "AFLoRA：设备能力不一样，联邦微调的 LoRA 秩怎么分？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "AFLoRA: Adaptive LoRA for Resource-Efficient Federated Fine-Tuning of Large Language Models",
    "authors": "Yajie Zhou",
    "cover": "assets/cover-1127-aflora.jpg",
    "topics": [
      "fine-tuning",
      "resource",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "keywords": [
      "AFLoRA",
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "summary": "如果秩定得太大，弱设备训练慢、上传慢；如果全部按最弱设备配置，强设备又可能得不到充分利用。更麻烦的是，不同设备训练出的适配器大小不同，服务器该怎么合并？",
    "problem": "联邦微调里，我们希望多台设备各用自己的数据训练，再把学到的东西汇总起来。LoRA 让每台设备只需要训练一小部分参数，但问题并没有结束：设备内存、网络和本地数据都不同，统一设置同一个秩，真的合适吗？",
    "method": "AFLoRA 的回答是：让每个客户端根据资源和训练状态调整秩，再通过服务端和客户端分工以及秩感知聚合，把异构更新组合起来。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Yajie Zhou 等，AFLoRA: Adaptive LoRA for Resource-Efficient Federated Fine-Tuning of Large Language Models，IEEE Transactions on Mobile Computing，2026。论文",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3732331"
      }
    ]
  },
  {
    "id": "1128-fedpipe",
    "articleNo": "1128",
    "articleDate": "2026-11-28",
    "order": 71,
    "title": "FedPipe：联邦微调大模型，哪些权重要训练？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Automated Federated Pipeline for Parameter-Efficient Fine-Tuning of Large Language Models",
    "authors": "Zihan Fang",
    "cover": "assets/cover-1128-fedpipe.jpg",
    "topics": [
      "fine-tuning",
      "resource",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "keywords": [
      "FedPipe",
      "联邦微调",
      "资源优化",
      "LoRA"
    ],
    "summary": "FedPipe 提供的思路是：先识别对训练重要的权重，再结合各服务器资源配置适配器，并考虑量化与聚合。",
    "problem": "当多台边缘服务器一起微调大模型，加入 LoRA 是一种常见选择。但 LoRA 应该放在哪些权重上？每台服务器应该使用多大的秩和批大小？如果 GPU 显存不同，同一套配置可能让一部分设备很快完成，另一部分设备却迟迟跟不上。",
    "method": "图：论文 Fig. 8，FedPipe 的服务端与异构边缘服务器流程。",
    "takeaway": "基于论文原文和公众号讲解整理；具体适用条件与实验数据请查阅原文。",
    "citation": "Zihan Fang 等，Automated Federated Pipeline for Parameter-Efficient Fine-Tuning of Large Language Models，IEEE Transactions on Mobile Computing，2026 卷期。",
    "links": [
      {
        "label": "论文",
        "url": "https://hub.hku.hk/handle/10722/378443"
      }
    ]
  },
  {
    "id": "1129-uniflow",
    "articleNo": "1129",
    "articleDate": "2026-11-29",
    "order": 72,
    "title": "UniFLoW：图片、语音和文字分散在不同设备，怎么一起微调？",
    "venue": "ICML",
    "paperName": "UniFLoW: Universal Multi-Modal Federated LoRA Fine-Tuning Framework with Analytical Aggregation",
    "authors": "Haoyuan Liang",
    "topics": [
      "fine-tuning",
      "lora",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "联邦微调",
      "多模态",
      "LoRA"
    ],
    "keywords": [
      "视觉语言模型",
      "语音",
      "解析聚合"
    ],
    "summary": "在不同设备持有不同模态数据时，协作微调多模态大语言模型。",
    "problem": "图像、语音和文字需要不同编码器；客户端分别平均 LoRA 因子可能使聚合后的更新出现偏差。",
    "method": "使用模态专用编码器和映射接入共享语言模型，结合两阶段训练与 FedA²-LoRA 解析聚合。",
    "takeaway": "聚合低秩因子时需要考虑矩阵乘积的一致性；实验覆盖多模态和语言理解任务。",
    "citation": "Haoyuan Liang et al. UniFLoW: Universal Multi-Modal Federated LoRA Fine-Tuning Framework with Analytical Aggregation. ICML, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.mlr.press/v306/liang26ab.html"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "cover": "assets/cover-1129-uniflow.jpg"
  },
  {
    "id": "1130-lyra-fl",
    "articleNo": "1130",
    "articleDate": "2026-11-30",
    "order": 73,
    "title": "LyRA-FL：无线信道不稳定，联邦学习该让谁先参加？",
    "venue": "IEEE TMC",
    "paperName": "LyRA-FL: A Scheduler for Federated Fine-Tuning of Foundation Models in Wireless Networks",
    "authors": "Ruslan Zhagypar",
    "topics": [
      "fine-tuning",
      "resource",
      "lyapunov"
    ],
    "topicLabels": [
      "联邦微调",
      "无线调度",
      "视觉基础模型"
    ],
    "keywords": [
      "客户端选择",
      "通信可靠性",
      "公平性"
    ],
    "summary": "结合传输成功概率、参与价值和公平性，调度无线联邦基础模型微调。",
    "problem": "只选择信道好的设备可能遗漏有价值的数据，忽略链路失败又会影响有效更新。",
    "method": "通过 Lyapunov 虚拟队列平衡长期公平性，结合客户端参与价值和无线成功概率选择设备，并采用 LoRA 微调。",
    "takeaway": "论文实验使用 SegFormer 视觉语义分割模型；结果不能直接当作文本大模型结果。",
    "citation": "Ruslan Zhagypar et al. LyRA-FL: A Scheduler for Federated Fine-Tuning of Foundation Models in Wireless Networks. IEEE TMC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3724239"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "cover": "assets/cover-1130-lyra-fl.jpg"
  },
  {
    "id": "1201-cot-lm",
    "articleNo": "1201",
    "articleDate": "2026-12-01",
    "order": 74,
    "title": "CoT-LM：大模型不下发，小模型不上传，怎么一起微调？",
    "venue": "IEEE ToN",
    "paperName": "Toward Communication-Efficient and Data-Free Collaborative Fine-Tuning Between Small and Large Language Models",
    "authors": "Zhenya Ma",
    "topics": [
      "fine-tuning",
      "collaboration",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "大小模型协同",
      "通信优化"
    ],
    "keywords": [
      "合成数据",
      "小模型反馈",
      "异步协作"
    ],
    "summary": "让云端大模型和本地小模型交换合成数据与反馈，协作适配任务。",
    "problem": "客户端不便上传私有数据，大模型提供方不愿分发完整权重，客户端还面临计算和通信限制。",
    "method": "客户端使用私有数据训练小模型，服务器生成合成样本，小模型评价并反馈；服务器据此改进大模型并返回筛选样本。",
    "takeaway": "原始数据与模型权重不直接交换，但合成样本及反馈仍需通信，也需要考虑信息泄露风险。",
    "citation": "Zhenya Ma et al. Toward Communication-Efficient and Data-Free Collaborative Fine-Tuning Between Small and Large Language Models. IEEE Transactions on Networking, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TON.2026.3695944"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "IEEE ToN",
    "paperYear": "2026",
    "cover": "assets/cover-1201-cot-lm.jpg"
  },
  {
    "id": "1202-haflq",
    "articleNo": "1202",
    "articleDate": "2026-12-02",
    "order": 75,
    "title": "HAFLQ：联邦大模型的精度怎么分配？把显存、训练和无线通信一起考虑",
    "venue": "IEEE TWC",
    "paperName": "HAFLQ: Heterogeneous Adaptive Federated LoRA Fine-Tuned LLM With Quantization",
    "authors": "Yang Su",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "边缘智能"
    ],
    "summary": "按模型块和秩一分量的重要性调整量化、训练和上传配置，并聚合客户端更新。",
    "problem": "模型量化、LoRA训练和无线通信面临多重异构资源限制。",
    "method": "按模型块和秩一分量的重要性调整量化、训练和上传配置，并聚合客户端更新。",
    "takeaway": "方法效果和系统成本取决于论文的具体模型、任务及实验设置。",
    "citation": "Yang Su et al. HAFLQ: Heterogeneous Adaptive Federated LoRA Fine-Tuned LLM With Quantization. IEEE TWC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TWC.2026.3711528"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "IEEE TWC",
    "paperYear": "2026",
    "cover": "assets/cover-1202-haflq.svg"
  },
  {
    "id": "1203-fedotab",
    "articleNo": "1203",
    "articleDate": "2026-12-03",
    "order": 76,
    "title": "FedOTAB：只传 LoRA 的一个矩阵，如何减少通信又控制聚合误差？",
    "venue": "IEEE TMC",
    "paperName": "Federated LoRA Fine-Tuning of LLMs With Only Transmitting Matrix A or B",
    "authors": "Yiming Chen",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "边缘智能"
    ],
    "summary": "客户端交替训练和传输一个因子，服务器通过受约束的近似重建控制聚合误差。",
    "problem": "LoRA 因子通信开销较高，分别聚合会产生误差。",
    "method": "客户端交替训练和传输一个因子，服务器通过受约束的近似重建控制聚合误差。",
    "takeaway": "方法效果和系统成本取决于论文的具体模型、任务及实验设置。",
    "citation": "Yiming Chen et al. Federated LoRA Fine-Tuning of LLMs With Only Transmitting Matrix A or B. IEEE TMC, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3696859"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "cover": "assets/cover-1203-fedotab.svg"
  },
  {
    "id": "1204-feddynmask",
    "articleNo": "1204",
    "articleDate": "2026-12-04",
    "order": 77,
    "title": "FedDynMask：哪些参数值得共享？用动态掩码划分公共区和私人区",
    "venue": "IEEE INFOCOM",
    "paperName": "FedDynMask: Efficient Federated Fine-Tuning for Edge LLMs via Dynamic Sparse Masking",
    "authors": "Yan Wang",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "边缘智能"
    ],
    "summary": "动态个性化掩码选择参数位置，服务器按参与客户端的掩码交集聚合公共部分。",
    "problem": "客户端数据不同，统一共享适配器可能产生通信开销和个性化干扰。",
    "method": "动态个性化掩码选择参数位置，服务器按参与客户端的掩码交集聚合公共部分。",
    "takeaway": "方法效果和系统成本取决于论文的具体模型、任务及实验设置。",
    "citation": "Yan Wang et al. FedDynMask: Efficient Federated Fine-Tuning for Edge LLMs via Dynamic Sparse Masking. IEEE INFOCOM, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://ieeexplore.ieee.org/document/11571368/"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "IEEE INFOCOM",
    "paperYear": "2026",
    "cover": "assets/cover-1204-feddynmask.svg"
  },
  {
    "id": "1205-chainfed",
    "articleNo": "1205",
    "articleDate": "2026-12-05",
    "order": 78,
    "title": "ChainFed：端侧显存装不下端到端训练，能不能一层一层地微调？",
    "venue": "ACL",
    "paperName": "Beyond End-to-End: Dynamic Chain Optimization for Private LLM Adaptation on the Edge",
    "authors": "Yebo Wu",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "资源优化"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "边缘智能"
    ],
    "summary": "以重叠滑动窗口分阶段优化适配器，并使用全局任务信号与自适应起点。",
    "problem": "端到端微调的激活和反向传播状态可能超出设备内存。",
    "method": "以重叠滑动窗口分阶段优化适配器，并使用全局任务信号与自适应起点。",
    "takeaway": "方法效果和系统成本取决于论文的具体模型、任务及实验设置。",
    "citation": "Yebo Wu et al. Beyond End-to-End: Dynamic Chain Optimization for Private LLM Adaptation on the Edge. ACL, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://aclanthology.org/2026.acl-long.839/"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ACL",
    "paperYear": "2026",
    "cover": "assets/cover-1205-chainfed.svg"
  },
  {
    "id": "1206-fedproxy",
    "articleNo": "1206",
    "articleDate": "2026-12-06",
    "order": 79,
    "title": "FedProxy：大模型不下发，代理小模型如何替它学回客户端知识？",
    "venue": "ACL",
    "paperName": "FedProxy: Federated Fine-Tuning of LLMs via Proxy SLMs and Heterogeneity-Aware Fusion",
    "authors": "Tao Fan 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "客户端拥有任务数据，服务端拥有大模型。直接下发完整大模型可能带来算力开销和模型权重保护问题。FedProxy 让服务器先构造代理小模型，让客户端在代理上学习，再把知识融合回原模型。",
    "problem": "客户端拥有任务数据，服务端拥有大模型。直接下发完整大模型可能带来算力开销和模型权重保护问题。FedProxy 让服务器先构造代理小模型，让客户端在代理上学习，再把知识融合回原模型。",
    "method": "和前面介绍的 CoT-LM 相比，FedProxy 的关键交换对象是代理模型及其更新；两者都涉及大小模型，但一个使用代理训练与参数融合，另一个主要交换合成样本和反馈。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Tao Fan 等，FedProxy: Federated Fine-Tuning of LLMs via Proxy SLMs and Heterogeneity-Aware Fusion，ACL，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://aclanthology.org/2026.acl-long.794/"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ACL",
    "paperYear": "2026",
    "cover": "assets/cover-1206-fedproxy.svg"
  },
  {
    "id": "1207-smartfed",
    "articleNo": "1207",
    "articleDate": "2026-12-07",
    "order": 80,
    "title": "SmartFed：把已有 LoRA 拆成秩一专家，让边缘设备按需复用",
    "venue": "ICML",
    "paperName": "Don’t Reinvent the Wheel, Just Realign the Spokes: Resource-Efficient Federated Fine-Tuning via Rank-Wise Expert Assembly",
    "authors": "Yebo Wu 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "针对新任务，每次都从头训练适配器，可能重复学习已有技能。SmartFed 将已有 LoRA 拆成细粒度专家，针对输入和资源选择一部分使用，再通过配额控制不同矩阵的专家数量。",
    "problem": "针对新任务，每次都从头训练适配器，可能重复学习已有技能。SmartFed 将已有 LoRA 拆成细粒度专家，针对输入和资源选择一部分使用，再通过配额控制不同矩阵的专家数量。",
    "method": "简单线性合并多个 LoRA 可能产生不需要的跨适配器交叉项；若把每个完整适配器作为一个专家，粒度又较粗。论文提出 Mixture of Rank-Wise Experts，简称 MoRE，将复用粒度下沉到秩一分量。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Yebo Wu 等，Don’t Reinvent the Wheel, Just Realign the Spokes: Resource-Efficient Federated Fine-Tuning via Rank-Wise Expert Assembly，ICML，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.mlr.press/v306/wu26ab.html"
      },
      {
        "label": "代码",
        "url": "https://github.com/benmagnifico/SmartFed"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "cover": "assets/cover-1207-smartfed.svg"
  },
  {
    "id": "1208-feedsign",
    "articleNo": "1208",
    "articleDate": "2026-12-08",
    "order": 81,
    "title": "FeedSign：每一步只传 1 bit，联邦大模型还能完成全参数微调吗？",
    "venue": "TMC",
    "paperName": "FeedSign: Robust Full-Parameter Federated Fine-Tuning of Large Models With Extremely Low Communication Overhead of One Bit",
    "authors": "Zhijie Cai、Haolong Chen、Guangxu Zhu、Qingjiang Shi、Kaibin Huang",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "多台设备想用各自的数据共同微调大模型，首先面临两笔开销：客户端需要训练模型，服务器和客户端还需要反复交换更新。模型越大，这两笔账通常越难承担。",
    "problem": "多台设备想用各自的数据共同微调大模型，首先面临两笔开销：客户端需要训练模型，服务器和客户端还需要反复交换更新。模型越大，这两笔账通常越难承担。",
    "method": "如果设备不上传模型参数，也不上传完整梯度，只告诉服务器一个“正”或“负”的信号，服务器还能汇总大家的学习结果吗？",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Zhijie Cai、Haolong Chen、Guangxu Zhu、Qingjiang Shi、Kaibin Huang，FeedSign: Robust Full-Parameter Federated Fine-Tuning of Large Models With Extremely Low Communication Overhead of One Bit，TMC，2026。",
    "links": [
      {
        "label": "论文 DOI",
        "url": "https://doi.org/10.1109/TMC.2026.3677600"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "TMC",
    "paperYear": "2026",
    "cover": "assets/cover-1208-feedsign.svg"
  },
  {
    "id": "1209-feddr-lora",
    "articleNo": "1209",
    "articleDate": "2026-12-09",
    "order": 82,
    "title": "FedDR-LoRA：客户端标签有噪声，怎样避免错误知识污染全局适配器？",
    "venue": "ICML",
    "paperName": "Decoupled Low-Rank Adaptation for Robust Federated Fine-Tuning",
    "authors": "Xiuwen Fang 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "联邦学习常常假设本地标签可靠，但实际数据可能含错误标注。所有客户端照常训练并聚合时，错误信息也会被共享。FedDR-LoRA 根据 LoRA 两个因子对噪声的不同敏感性设计双分支训练。",
    "problem": "联邦学习常常假设本地标签可靠，但实际数据可能含错误标注。所有客户端照常训练并聚合时，错误信息也会被共享。FedDR-LoRA 根据 LoRA 两个因子对噪声的不同敏感性设计双分支训练。",
    "method": "实验对象需先说明：论文主要评估视觉分类任务，并有 RoBERTa-Base 语言理解实验；不能把其结果说成 Llama 或 Qwen 生成式任务的实测效果。它讨论的是预训练模型联邦微调的噪声鲁棒性。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Xiuwen Fang 等，Decoupled Low-Rank Adaptation for Robust Federated Fine-Tuning，ICML，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.mlr.press/v306/fang26v.html"
      },
      {
        "label": "代码",
        "url": "https://github.com/FangXiuwen/FedDR-LoRA"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "cover": "assets/cover-1209-feddr-lora.svg"
  },
  {
    "id": "1210-la-lora",
    "articleNo": "1210",
    "articleDate": "2026-12-10",
    "order": 83,
    "title": "LA-LoRA：联邦学习加入差分隐私后，LoRA 的两个矩阵为什么更难训练？",
    "venue": "ICLR",
    "paperName": "Rethinking LoRA for Privacy-Preserving Federated Learning in Large Models",
    "authors": "Jin Liu 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "联邦学习不集中原始数据，但上传更新仍可能泄露信息。差分隐私通过裁剪和加噪限制单条记录的影响；然而噪声也可能影响模型训练。LA-LoRA 进一步追问：为什么 LoRA 的双矩阵结构，会让这个权衡变得更复杂？",
    "problem": "联邦学习不集中原始数据，但上传更新仍可能泄露信息。差分隐私通过裁剪和加噪限制单条记录的影响；然而噪声也可能影响模型训练。LA-LoRA 进一步追问：为什么 LoRA 的双矩阵结构，会让这个权衡变得更复杂？",
    "method": "论文面向差分隐私联邦微调，讨论三个问题：两个因子的梯度相互耦合、乘积结构中的噪声项，以及全局聚合后的损失曲面。实验包括 Swin 视觉模型与 RoBERTa-Base；不能把视觉数据集上的结果标成生成式 LLM 的测试。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Jin Liu 等，Rethinking LoRA for Privacy-Preserving Federated Learning in Large Models，ICLR，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/34b13425b5ba8ad05d97b0043df52ed3-Abstract-Conference.html"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ICLR",
    "paperYear": "2026",
    "cover": "assets/cover-1210-la-lora.svg"
  },
  {
    "id": "1211-fedsb",
    "articleNo": "1211",
    "articleDate": "2026-12-11",
    "order": 84,
    "title": "Fed-SB：只训练一个小方阵，为什么能让 LoRA 聚合变得精确？",
    "venue": "TMLR",
    "paperName": "Fed-SB: A Silver Bullet for Extreme Communication Efficiency and Performance in (Private) Federated LoRA Fine-Tuning",
    "authors": "Raghav Singhal 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "联邦 LoRA 的参数已经比完整模型少，但当 A、B 都由客户端各自训练时，分别平均它们会引入交叉项。Fed-SB 固定共享的 A、B，仅训练中间小矩阵 R，让聚合对可训练量保持线性。",
    "problem": "联邦 LoRA 的参数已经比完整模型少，但当 A、B 都由客户端各自训练时，分别平均它们会引入交叉项。Fed-SB 固定共享的 A、B，仅训练中间小矩阵 R，让聚合对可训练量保持线性。",
    "method": "它支持普通和差分隐私设置，本地训练的对象是位于两个固定因子之间的矩阵，而不是两个标准 LoRA 因子均可训练。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Raghav Singhal 等，Fed-SB: A Silver Bullet for Extreme Communication Efficiency and Performance in (Private) Federated LoRA Fine-Tuning，TMLR，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://openreview.net/pdf/e0c4a8e5e2603f4df64ea65fe81d4bd52fc6d0a5.pdf"
      },
      {
        "label": "代码",
        "url": "https://github.com/CERT-Lab/fed-sb"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "TMLR",
    "paperYear": "2026",
    "cover": "assets/cover-1211-fedsb.svg"
  },
  {
    "id": "1212-ip-fedlora",
    "articleNo": "1212",
    "articleDate": "2026-12-12",
    "order": 85,
    "title": "加了差分隐私，联邦大模型就不准了？iP-FedLoRA 同时处理设备异构与噪声",
    "venue": "KDD",
    "paperName": "Efficient and Differentially Private Federated LLM Fine-Tuning on Heterogeneous Clients",
    "authors": "Nan Yan 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "联邦微调不上传原始数据，但参数更新仍可能泄露训练信息。差分隐私通过裁剪和加噪来限制单个客户端的影响；问题是，LoRA 的两个矩阵对噪声并不同样敏感，设备可训练的秩也不一样。将所有更新套用同一套噪声处理，可能严重损失精度。",
    "problem": "联邦微调不上传原始数据，但参数更新仍可能泄露训练信息。差分隐私通过裁剪和加噪来限制单个客户端的影响；问题是，LoRA 的两个矩阵对噪声并不同样敏感，设备可训练的秩也不一样。将所有更新套用同一套噪声处理，可能严重损失精度。",
    "method": "这篇 KDD 论文提出 iP-FedLoRA，把客户端资源、LoRA 矩阵结构、差分隐私和异构知识聚合放到同一条训练链路中。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Nan Yan 等，Efficient and Differentially Private Federated LLM Fine-Tuning on Heterogeneous Clients，KDD，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3770855.3817914"
      },
      {
        "label": "代码",
        "url": "https://github.com/lunan0320/iP-FedLoRA"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "KDD",
    "paperYear": "2026",
    "cover": "assets/cover-1212-ip-fedlora.svg"
  },
  {
    "id": "1213-fedsea-llama",
    "articleNo": "1213",
    "articleDate": "2026-12-13",
    "order": 86,
    "title": "端侧放不下大模型怎么办？FedSEA-LLaMA 把模型拆开协同训练",
    "venue": "AAAI",
    "paperName": "FedSEA-LLaMA: A Secure, Efficient and Adaptive Federated Splitting Framework for Large Language Models",
    "authors": "Zishuai Zhang 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "一台边缘设备很难独立训练完整大模型，但服务器又不应直接拿到用户原始数据。能否把模型拆开，让设备保存两端，服务器计算中间部分？",
    "problem": "一台边缘设备很难独立训练完整大模型，但服务器又不应直接拿到用户原始数据。能否把模型拆开，让设备保存两端，服务器计算中间部分？",
    "method": "这就是联邦分割学习的基本出发点。FedSEA-LLaMA 在此基础上处理三个实际问题：中间表示可能泄密、设备与服务器之间通信频繁、固定切分位置难以适应不同任务和资源。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Zishuai Zhang 等，FedSEA-LLaMA: A Secure, Efficient and Adaptive Federated Splitting Framework for Large Language Models，AAAI，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://ojs.aaai.org/index.php/AAAI/article/download/40100/44061"
      },
      {
        "label": "代码",
        "url": "https://github.com/TAP-LLM/SplitFedLLM/tree/main/FedSEA-LLaMA"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "AAAI",
    "paperYear": "2026",
    "cover": "assets/cover-1213-fedsea-llama.svg"
  },
  {
    "id": "1214-florg",
    "articleNo": "1214",
    "articleDate": "2026-12-14",
    "order": 87,
    "title": "LoRA 的两个矩阵分别平均，为什么会出错？FLoRG 从 Gram 矩阵重新设计聚合",
    "venue": "ICLR",
    "paperName": "FLoRG: Federated Fine-tuning with Low-rank Gram Matrices and Procrustes Alignment",
    "authors": "Chuiyang Meng, Ming Tang, Vincent W. S. Wong",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "联邦 LoRA 最直观的做法，是每个客户端训练 $A_i$、$B_i$，服务器分别平均后再下发。这个步骤看似自然，却隐藏着一个代数问题：先分别平均再相乘，并不等于先相乘再平均。",
    "problem": "联邦 LoRA 最直观的做法，是每个客户端训练 $A_i$、$B_i$，服务器分别平均后再下发。这个步骤看似自然，却隐藏着一个代数问题：先分别平均再相乘，并不等于先相乘再平均。",
    "method": "FLoRG 从这个问题出发，重新设计可训练参数和服务器聚合，并进一步解决分解结果跨轮不一致的问题。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Chuiyang Meng, Ming Tang, Vincent W. S. Wong，FLoRG: Federated Fine-tuning with Low-rank Gram Matrices and Procrustes Alignment，ICLR，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/85ce42cbc4842572cfe7a9a9b8fc95ec-Abstract-Conference.html"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "ICLR",
    "paperYear": "2026",
    "cover": "assets/cover-1214-florg.svg"
  },
  {
    "id": "1215-fedalt",
    "articleNo": "1215",
    "articleDate": "2026-12-15",
    "order": 88,
    "title": "全局模型不一定适合每个人：FedALT 怎样让联邦大模型实现个性化？",
    "venue": "AAAI",
    "paperName": "FedALT: Federated Fine-Tuning through Adaptive Local Training with Rest-of-World LoRA",
    "authors": "Jieming Bian 等",
    "topics": [
      "fine-tuning",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "边缘智能"
    ],
    "keywords": [
      "大模型",
      "参数高效微调",
      "协同学习"
    ],
    "summary": "不同用户让大模型处理的任务可能完全不同：有人写摘要，有人做分类，还有人回答专业问题。如果每一轮都把所有适配器平均，再让所有人从同一个结果继续训练，其他客户端的更新可能干扰本地任务。",
    "problem": "不同用户让大模型处理的任务可能完全不同：有人写摘要，有人做分类，还有人回答专业问题。如果每一轮都把所有适配器平均，再让所有人从同一个结果继续训练，其他客户端的更新可能干扰本地任务。",
    "method": "FedALT 的思路是：每位客户端保留自己的 LoRA，同时接收来自其他客户端的知识，并按输入自适应决定两者如何配合。",
    "takeaway": "方法效果与成本需结合论文中的模型、任务及实验设置理解。",
    "citation": "Jieming Bian 等，FedALT: Federated Fine-Tuning through Adaptive Local Training with Rest-of-World LoRA，AAAI，2026。",
    "links": [
      {
        "label": "论文",
        "url": "https://ojs.aaai.org/index.php/AAAI/article/download/39054/43016"
      },
      {
        "label": "代码",
        "url": "https://github.com/jmbian/FedALT"
      }
    ],
    "type": "论文精读",
    "level": "进阶",
    "venueGroup": "AAAI",
    "paperYear": "2026",
    "cover": "assets/cover-1215-fedalt.svg"
  },
  {
    "id": "1216-ppfedit",
    "articleNo": "1216",
    "articleDate": "2026-12-16",
    "order": 89,
    "title": "每个客户端只有几条数据，还能联邦微调大模型吗？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACM TIST",
    "venueGroup": "ACM TIST",
    "paperYear": "2026",
    "paperName": "PPFedIT: Towards Privacy-preserving Federated Instruction Tuning with Few-shot Local Examples",
    "authors": "Zhuo Zhang 等",
    "cover": "https://img.wemd.app/1797407368631_xmutpx.png",
    "topics": [
      "fine-tuning",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "联邦微调",
      "少样本",
      "隐私保护"
    ],
    "keywords": [
      "指令微调",
      "合成数据",
      "参数隔离"
    ],
    "summary": "PPFedIT 针对客户端本地样本稀缺和隐私保护需求，结合合成数据筛选、隔离训练与本地模型混合实现联邦指令微调。",
    "problem": "本地指令样本太少容易过拟合，直接用原样本训练共享模型还可能带来信息泄露风险。",
    "method": "客户端围绕本地少量样本生成候选数据并用本地模型筛选。共享路径使用筛选后的合成样本，本地路径使用原始样本，再在客户端实施模型混合。",
    "takeaway": "结合消融评估数据扩充、样本筛选和参数混合的贡献，并单独考察隐私风险。",
    "citation": "Zhang, Z., et al. PPFedIT: Towards Privacy-preserving Federated Instruction Tuning with Few-shot Local Examples. ACM Transactions on Intelligent Systems and Technology, 17(5), 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1145/3806196"
      }
    ]
  },
  {
    "id": "1217-fedzo",
    "articleNo": "1217",
    "articleDate": "2026-12-17",
    "order": 90,
    "title": "不用反向传播也能联邦微调大模型？零阶优化如何应对数据异构",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACL",
    "venueGroup": "ACL",
    "paperYear": "2026",
    "paperName": "Global Adaptive Momentum Meets Local Personalized Perturbation: Efficient Federated LLM Fine-Tuning with Zeroth-Order Gradients",
    "authors": "Zihan Chen, Howard Hao Yang, Tony Quek, Kai Fong Ernest Chong",
    "cover": "https://img.wemd.app/1797407713122_iq29yd.png",
    "topics": [
      "fine-tuning",
      "ondevice-tuning",
      "data-heterogeneity"
    ],
    "topicLabels": [
      "联邦微调",
      "零阶优化",
      "数据异构"
    ],
    "keywords": [
      "个性化扰动",
      "自适应动量",
      "前向计算"
    ],
    "summary": "这篇 ACL 论文将客户端个性化扰动与服务器自适应动量结合，用前向损失估计联邦微调需要的梯度。",
    "problem": "反向传播的激活内存开销较高。改用零阶估计后，客户端数据异构也会影响扰动方向和聚合效率。",
    "method": "客户端根据本地任务组织扰动方向，通过正负扰动损失差估计梯度。服务器利用共享信息重建相关估计，并用全局自适应动量更新。",
    "takeaway": "比较零阶方法时应一起报告扰动尺度、方向数量、训练效果与通信开销。",
    "citation": "Chen, Z., Yang, H. H., Quek, T. Q. S., & Chong, K. F. E. Global Adaptive Momentum Meets Local Personalized Perturbation: Efficient Federated LLM Fine-Tuning with Zeroth-Order Gradients. ACL, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://aclanthology.org/2026.acl-long.1851/"
      }
    ]
  },
  {
    "id": "1218-she-lora",
    "articleNo": "1218",
    "articleDate": "2026-12-18",
    "order": 91,
    "title": "联邦大模型不上传数据就安全吗？SHE-LoRA 只加密敏感参数",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICLR",
    "venueGroup": "ICLR",
    "paperYear": "2026",
    "paperName": "SHE-LoRA: Selective Homomorphic Encryption for Federated Tuning with Heterogeneous LoRA",
    "authors": "Jianmin Liu, Li Yan, Borui Li, Lei Yu, Chao Shen",
    "cover": "assets/cover-1218-she-lora.png",
    "topics": [
      "fine-tuning",
      "lora",
      "security",
      "rank",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "选择性加密",
      "异构秩"
    ],
    "keywords": [
      "SHE-LoRA",
      "同态加密",
      "敏感列",
      "LoRA 聚合",
      "CKKS"
    ],
    "summary": "客户端保留原始数据，上传的 LoRA 更新仍可能泄露训练信息。SHE-LoRA 让各端按预算选择需要加密的列，并支持不同秩的适配器一起训练。",
    "problem": "全量同态加密开销高。各端选出的敏感位置和适配器秩又有差异，服务器如何在有限预算下对齐并聚合更新？",
    "method": "客户端按敏感性协商列顺序，再按各自预算加密 A 矩阵中的部分列。服务器分别聚合明文和密文更新，客户端解密后结合矩阵分解，恢复适合本地秩的 LoRA 参数。",
    "takeaway": "判断选择性加密是否值得，要同时比较加密时间、通信量、任务效果和给定攻击条件下的数据重建结果。",
    "citation": "Liu, J., Yan, L., Li, B., Yu, L., & Shen, C. SHE-LoRA: Selective Homomorphic Encryption for Federated Tuning with Heterogeneous LoRA. ICLR, 2026.",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/file/fa905aad9cf059f17761c27e6401f1f0-Paper-Conference.pdf"
      },
      {
        "label": "代码",
        "url": "https://github.com/liyan2015/SHE-LoRA"
      }
    ]
  },
  {
    "id": "1219-fkl",
    "articleNo": "1219",
    "articleDate": "2026-12-19",
    "order": 92,
    "title": "联邦大模型一定要交换参数吗？FKL 用知识共享连接不同模型",
    "type": "论文精读",
    "level": "进阶",
    "venue": "IEEE TMC",
    "venueGroup": "IEEE TMC",
    "paperYear": "2026",
    "paperName": "Efficient and Privacy-Preserving Federated Knowledge Learning for Distributed LLM",
    "authors": "Wei Sun, Xianda Wang, Zhicheng Liang, Tianyi Gong, Wanshun Lan, Yingchun Chen, Haoyue Li, Fangxin Wang",
    "cover": "assets/cover-1219-fkl.png",
    "topics": [
      "collaboration",
      "security",
      "resource"
    ],
    "topicLabels": [
      "联邦知识学习",
      "异构模型",
      "通信开销"
    ],
    "keywords": [
      "FKL",
      "联邦微调",
      "知识聚合",
      "去标识化",
      "token 级知识共享"
    ],
    "summary": "模型结构不同的机构怎样共同回答一个问题？FKL 让各端保留自己的领域模型，按任务返回经过处理的知识片段，由服务器整合答案。",
    "problem": "模型结构和参数维度不同时，很难直接平均更新。周期性传输参数还会占用带宽，并可能泄露训练信息。",
    "method": "服务器将用户任务拆成知识需求，向相关客户端发出请求。各端用本地模型作答，先做去标识化，再返回文本片段。服务器筛选和整合这些内容，生成最终回答。",
    "takeaway": "比较知识共享与参数交换的通信开销，需要固定任务量和目标效果，合计多次请求与回复的字节数。命名实体密度只能反映部分隐私风险。",
    "citation": "Sun, W., et al. Efficient and Privacy-Preserving Federated Knowledge Learning for Distributed LLM. IEEE Transactions on Mobile Computing, 25(8), 12653–12669, 2026. https://doi.org/10.1109/TMC.2026.3674545",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3674545"
      }
    ]
  },
  {
    "id": "1220-securegate",
    "articleNo": "1220",
    "articleDate": "2026-12-20",
    "order": 93,
    "title": "联邦训练后的大模型仍可能泄露隐私：双 LoRA 怎么控制敏感信息？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACL",
    "venueGroup": "ACL",
    "paperYear": "2026",
    "paperName": "SecureGate: Learning When to Reveal PII Safely via Token-Gated Dual-Adapters for Federated LLMs",
    "authors": "Mohamed Shaaban, Mohamed Elmahallawy",
    "cover": "assets/cover-1220-securegate.png",
    "topics": [
      "fine-tuning",
      "lora",
      "security"
    ],
    "topicLabels": [
      "联邦微调",
      "双 LoRA",
      "隐私保护"
    ],
    "keywords": [
      "SecureGate",
      "PII",
      "敏感信息",
      "门控机制",
      "双适配器"
    ],
    "summary": "医院想让模型学会写病历，又不希望其他机构查到患者姓名。SecureGate 用两套 LoRA 分开处理可以共享的知识和仅限本地使用的信息。",
    "problem": "原始记录留在本地，微调后的模型仍可能记住个人信息。全部脱敏又会影响本地授权业务。",
    "method": "共享适配器在脱敏数据上训练并参与聚合，另一套适配器用原始数据在本地训练。推理时，门控模块根据控制令牌选择适配器。",
    "takeaway": "训练前漏掉的敏感字段和推理时错误放行的请求会带来不同风险，需要分别检查脱敏效果与授权行为。",
    "citation": "Shaaban, M., & Elmahallawy, M. SecureGate: Learning When to Reveal PII Safely via Token-Gated Dual-Adapters for Federated LLMs. Proceedings of ACL 2026, 42593–42610. https://aclanthology.org/2026.acl-long.1972/",
    "links": [
      {
        "label": "论文",
        "url": "https://aclanthology.org/2026.acl-long.1972/"
      },
      {
        "label": "代码",
        "url": "https://github.com/wsu-cyber-security-lab-ai/SecureGate"
      }
    ]
  },
  {
    "id": "1221-safe-fedllm",
    "articleNo": "1221",
    "articleDate": "2026-12-21",
    "order": 94,
    "title": "有人在联邦微调中投毒怎么办？Safe-FedLLM 从 LoRA 更新中识别恶意客户端",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ACL",
    "venueGroup": "ACL",
    "paperYear": "2026",
    "paperName": "Safe-FedLLM: Delving into the Safety of Federated Large Language Models",
    "authors": "Mingxiang Tao, Yu Tian, Wenxuan Tu, Yue Yang, Xue Yang, Xiangyan Tang",
    "cover": "assets/cover-1221-safe-fedllm.png",
    "topics": [
      "fine-tuning",
      "security",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "投毒防御",
      "LoRA 更新"
    ],
    "keywords": [
      "Safe-FedLLM",
      "LoRA-Probe",
      "恶意客户端",
      "轻量探针",
      "投毒防御"
    ],
    "summary": "看不到客户端的原始训练数据，服务器能否发现有害更新？Safe-FedLLM 从 LoRA 参数变化中提取行为特征，用轻量探针辅助聚合决策。",
    "problem": "服务器需要抑制恶意更新，同时避免把数据分布特殊的正常客户端误判为攻击者。",
    "method": "用标注过的 LoRA 更新离线训练探针，再用探针得分调整聚合权重。论文比较训练步、客户端和独立影子 LoRA 分支三种检测方式，影子分支只用于检测。",
    "takeaway": "评估探针时，要同时比较恶意更新漏检、正常更新误判和主任务表现，并关注未见过的攻击与数据分布。",
    "citation": "Tao, M., et al. Safe-FedLLM: Delving into the Safety of Federated Large Language Models. Proceedings of ACL 2026, 24405–24420. https://aclanthology.org/2026.acl-long.1120/",
    "links": [
      {
        "label": "论文",
        "url": "https://aclanthology.org/2026.acl-long.1120/"
      },
      {
        "label": "代码",
        "url": "https://github.com/dmqx/Safe-FedLLM"
      }
    ]
  },
  {
    "id": "1222-oblivionis",
    "articleNo": "1222",
    "articleDate": "2026-12-22",
    "order": 95,
    "title": "数据参与过联邦微调，还能让大模型把它“忘掉”吗？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "AAAI",
    "venueGroup": "AAAI",
    "paperYear": "2026",
    "paperName": "Oblivionis: A Lightweight Learning and Unlearning Framework for Federated Large Language Models",
    "authors": "Fuyao Zhang, Xinyu Yan, Tiantong Wu, Wenjie Li, Tianxiang Chen, Yang Cao, Ran Yan, Longtao Huang, Wei Yang Bryan Lim, Qiang Yang",
    "cover": "assets/cover-1222-oblivionis.png",
    "topics": [
      "fine-tuning",
      "security",
      "lora"
    ],
    "topicLabels": [
      "联邦微调",
      "机器遗忘",
      "LoRA"
    ],
    "keywords": [
      "Oblivionis",
      "联邦遗忘",
      "数据撤回",
      "GradDiff",
      "NPO"
    ],
    "summary": "删除本地记录之后，已经进入全局模型的影响怎么办？Oblivionis 把联邦微调与机器遗忘放在一起，比较移除指定数据影响的代价。",
    "problem": "多轮聚合让各方更新彼此交织。撤回数据时，既要减少指定样本的影响，也要保留其他样本学到的能力。",
    "method": "框架集成 6 种联邦学习算法和 5 种遗忘算法，对比不同训练与遗忘组合在遗忘集、保留集和其他任务上的表现。",
    "takeaway": "模型拒答不足以证明已经遗忘。比较遗忘效果时，还应检查保留任务的性能损失和执行成本。",
    "citation": "Zhang, F., et al. Oblivionis: A Lightweight Learning and Unlearning Framework for Federated Large Language Models. Proceedings of AAAI 2026. https://ojs.aaai.org/index.php/AAAI/article/download/40045/44006",
    "links": [
      {
        "label": "论文",
        "url": "https://ojs.aaai.org/index.php/AAAI/article/download/40045/44006"
      },
      {
        "label": "代码",
        "url": "https://github.com/fyzhang1/Oblivionis"
      }
    ]
  },
  {
    "id": "1223-fedwave",
    "articleNo": "1223",
    "articleDate": "2026-12-23",
    "order": 96,
    "title": "4 个 AI 专家一起做决策，为什么只选 2 个？FedWave 的联邦微调实验",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICML",
    "venueGroup": "ICML",
    "paperYear": "2026",
    "paperName": "Weaving in the Clouds: Achieving Synergistic Collaboration among LLM Agents via Federated Learning",
    "authors": "Jiaxing Zhao, Hongbin Xie, Yuzhen Lei, Xuan Song, Zhuoran Shi, Lianxin Li, Shuangxue Liu, Haoran Zhang",
    "cover": "assets/cover-1223-fedwave.png",
    "topics": [
      "fine-tuning",
      "lora",
      "collaboration"
    ],
    "topicLabels": [
      "联邦微调",
      "LoRA",
      "多智能体协作"
    ],
    "keywords": [
      "FedWave",
      "VCLayer",
      "MoE",
      "专家路由",
      "DPO"
    ],
    "summary": "设计想换材料，采购却要等半年交货。FedWave 让各部门保留各自的专业知识，再按问题挑选专家，共同判断一份订单能否按时交付。",
    "problem": "数据分散在不同部门，前一环节的决策会改变下一环节的可行方案。直接平均各方 LoRA，容易忽略这种依赖关系。",
    "method": "价值链层建模环节之间的依赖，联邦 LoRA 保留各角色的专长。共享路由器按输入选择并融合专家，再用不同组合生成的偏好数据做 DPO 训练。",
    "takeaway": "在汽车业务任务的专家数量对照中，选两位专家得 27.50 分，四位全选为 22.60 分。这个结果取决于任务，不能据此把所有场景的专家数都固定为两位。",
    "citation": "Zhao, J., et al. Weaving in the Clouds: Achieving Synergistic Collaboration among LLM Agents via Federated Learning. ICML 2026, PMLR 306, pp. 162414–162432. https://proceedings.mlr.press/v306/zhao26bd.html",
    "links": [
      {
        "label": "论文",
        "url": "https://proceedings.mlr.press/v306/zhao26bd.html"
      }
    ]
  },
  {
    "id": "1224-psoft",
    "articleNo": "1224",
    "articleDate": "2026-12-24",
    "order": 97,
    "title": "同样约 1400 万个参数，LoRA 的秩是 8，PSOFT 怎么做到了 424？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "ICLR",
    "venueGroup": "ICLR",
    "paperYear": "2026",
    "paperName": "Efficient Orthogonal Fine-Tuning with Principal Subspace Adaptation",
    "authors": "Fei Wu, Jia Hu, Geyong Min, Shiqiang Wang",
    "cover": "assets/cover-1224-psoft.png",
    "topics": [
      "lora"
    ],
    "topicLabels": [
      "参数高效微调",
      "正交变换",
      "LoRA"
    ],
    "keywords": [
      "PSOFT",
      "OFT",
      "SVD",
      "主子空间",
      "奇异值分解"
    ],
    "summary": "同样微调 LLaMA-3.1-8B，LoRA 用 1420 万个参数做到秩 8，PSOFT 用 1450 万个参数做到秩 424。这两个秩分别在数什么？",
    "problem": "直接训练高维正交矩阵开销很大。把旋转放进低维分解后，奇异值放在哪一边，又会影响变换能否保留向量的长度和夹角。",
    "method": "PSOFT 从预训练权重中取出前 r 个奇异方向，冻结剩余部分。它把奇异值放在右侧，在左侧正交基张成的空间里学习旋转，再用缩放向量调整幅度。",
    "takeaway": "八项常识推理任务上，PSOFT 和 LoRA 的平均准确率分别为 82.54% 和 81.11%。424 表示选出的方向数，不能用它和 8 的比值衡量表达能力。",
    "citation": "Fei Wu, Jia Hu, Geyong Min, Shiqiang Wang. Efficient Orthogonal Fine-Tuning with Principal Subspace Adaptation. ICLR 2026. https://openreview.net/forum?id=FSHrinMArK",
    "links": [
      {
        "label": "论文",
        "url": "https://openreview.net/forum?id=FSHrinMArK"
      },
      {
        "label": "代码",
        "url": "https://github.com/fei407/PSOFT"
      }
    ]
  },
  {
    "id": "1225-paac",
    "articleNo": "1225",
    "articleDate": "2026-12-25",
    "order": 98,
    "title": "让 AI 帮你退机票，能不能让云端大模型看不到订单号？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "NeurIPS",
    "venueGroup": "NeurIPS",
    "paperYear": "2026",
    "paperName": "Brinton. PAAC: Privacy-Aware Agentic Device-Cloud Collaboration",
    "authors": "Liangqi Yuan, Wenzhi Fang, Shiqiang Wang, Christopher G",
    "cover": "assets/cover-1225-paac.png",
    "topics": [
      "security",
      "collaboration"
    ],
    "topicLabels": [
      "端侧安全",
      "端云协同",
      "智能体"
    ],
    "keywords": [
      "PAAC",
      "隐私保护",
      "工具调用",
      "脱敏",
      "ReAct"
    ],
    "summary": "帮你退机票的 AI 得拿到订单号，但负责规划步骤的云端模型也需要看到它吗？PAAC 让手机在调用工具时才把代号换回真值。",
    "problem": "订单号既是隐私，也是工具执行所需的参数。直接删掉它，后续查询就可能失败。把完整结果发回云端，又会让隐私重新暴露。",
    "method": "设备保留真实参数和代号的映射，云端依据脱敏信息选择动作。设备还原参数、调用工具并筛选返回内容，端云分别更新记忆，共同判断任务是否完成。",
    "takeaway": "在 115 个零售任务的 P3 设置中，PAAC 的 ReAct 方案准确率为 58.5%，敏感实体残留比例为 16.2%。这项指标无法衡量通过上下文推断身份的风险。",
    "citation": "Liangqi Yuan, Wenzhi Fang, Shiqiang Wang, Christopher G. Brinton. PAAC: Privacy-Aware Agentic Device-Cloud Collaboration. NeurIPS 2026. https://arxiv.org/abs/2605.08646v2",
    "links": [
      {
        "label": "论文",
        "url": "https://arxiv.org/abs/2605.08646v2"
      },
      {
        "label": "项目主页",
        "url": "https://liangqiyuan.github.io/PAAC"
      }
    ]
  },
  {
    "id": "1226-flr-ss",
    "articleNo": "1226",
    "articleDate": "2026-12-26",
    "order": 99,
    "title": "两个 LoRA 矩阵各留最大的两个数，乘起来怎么全是零？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "TMC",
    "venueGroup": "TMC",
    "paperYear": "2026",
    "paperName": "FLR-SS: Accelerating Federated Large Language Model LoRA Tuning by Structural Sparsification",
    "authors": "Xiaoxin Su, Yipeng Zhou, Lin Zhu, Quan Z. Sheng, Ennan Zhai, Laizhong Cui",
    "cover": "assets/cover-1226-flr-ss.png",
    "topics": [
      "fine-tuning",
      "lora",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "LoRA",
      "通信优化"
    ],
    "keywords": [
      "FLR-SS",
      "结构化稀疏",
      "通信压缩",
      "FLASC"
    ],
    "summary": "两个 LoRA 因子各留绝对值最大的两个数，相乘却可能得到全零矩阵。FLR-SS 从一次内积出发，重新考虑有限的上传额度该留给谁。",
    "problem": "分别筛选两个因子的元素，可能删掉彼此配对的项。即使留下的数字很大，也未必能在矩阵乘积中贡献有效更新。",
    "method": "按平方和筛选 B 的行和 A 的列，保留中间维度上的完整内积。利用误差上界分配行列预算，再从缩小后的乘积中挑选上传元素。",
    "takeaway": "在 20Newsgroups 同分布实验中，相比 FLASC，FLR-SS 达到各自目标准确率所需的累计通信量在 RoBERTa 上少约 66.5%，在 LLaMA 3.2 上少约 7.7%。",
    "citation": "Xiaoxin Su, Yipeng Zhou, Lin Zhu, Quan Z. Sheng, Ennan Zhai, Laizhong Cui. FLR-SS: Accelerating Federated Large Language Model LoRA Tuning by Structural Sparsification. IEEE Transactions on Mobile Computing, 2026. https://doi.org/10.1109/TMC.2026.3752635",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3752635"
      }
    ]
  },
  {
    "id": "1228-fedquad",
    "articleNo": "1228",
    "articleDate": "2026-12-28",
    "order": 100,
    "title": "联邦微调想早点结束，为什么要让最快的设备多算几层？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "TMC",
    "venueGroup": "TMC",
    "paperYear": "2026",
    "paperName": "FedQuad: Adaptive Layer-Wise LoRA Deployment and Activation Quantization for Federated Fine-Tuning",
    "authors": "Jianchun Liu, Rukuo Li, Hongli Xu, Qianpiao Ma, Jiaming Yan, Liusheng Huang",
    "cover": "assets/cover-1228-fedquad.png",
    "topics": [
      "fine-tuning",
      "lora",
      "quantization",
      "resource"
    ],
    "topicLabels": [
      "联邦微调",
      "LoRA",
      "激活量化",
      "资源优化"
    ],
    "keywords": [
      "FedQuad",
      "异构设备",
      "逐层聚合",
      "等待时间",
      "HetLoRA"
    ],
    "summary": "同步训练时，先交卷的设备只能等。把这段时间用来多训练几层 LoRA，能不能让整个系统更早达到目标准确率？",
    "problem": "多训几层会增加激活内存和反向计算成本。压缩激活能腾出内存，却也要花时间。每台设备能装下的方案和最值得跑的方案未必相同。",
    "method": "FedQuad 为每种训练深度求出满足内存约束的最少量化层数，用上一轮梯度范数估计收益，结合预计完成时间打分。服务器逐层聚合，只计入实际训练该层的设备。",
    "takeaway": "在 MNLI 上达到 87.5% 准确率，FedQuad 用了 14213 秒，HetLoRA 用了 20642 秒，约为 1.45 倍加速。若主要瓶颈在上传，还要单独衡量通信耗时。",
    "citation": "Jianchun Liu, Rukuo Li, Hongli Xu, Qianpiao Ma, Jiaming Yan, Liusheng Huang. FedQuad: Adaptive Layer-Wise LoRA Deployment and Activation Quantization for Federated Fine-Tuning. IEEE Transactions on Mobile Computing, 25(5), 6320–6334, 2026. https://doi.org/10.1109/TMC.2025.3637064",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2025.3637064"
      }
    ]
  },
  {
    "id": "1229-wirelesslora",
    "articleNo": "1229",
    "articleDate": "2026-12-29",
    "order": 102,
    "title": "联邦微调少连几个邻居，参数冲突降了，准确率怎么也掉了 12 个点？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "TMC",
    "venueGroup": "TMC",
    "paperYear": "2027",
    "paperName": "S. Quek, Changchuan Yin. Wireless Federated Multi-Task LLM Fine-Tuning via Sparse-and-Orthogonal LoRA",
    "authors": "Nuocheng Yang, Sihua Wang, Ouwen Huan, Tony Q",
    "cover": "assets/cover-1229-wirelesslora.png",
    "topics": [
      "fine-tuning",
      "lora",
      "multi-task",
      "collaboration"
    ],
    "topicLabels": [
      "联邦微调",
      "LoRA",
      "多任务学习",
      "去中心化协作"
    ],
    "keywords": [
      "WirelessLoRA",
      "稀疏正交LoRA",
      "参数碰撞",
      "隐式混合专家",
      "无线组网"
    ],
    "summary": "设备少连几个邻居，参数碰撞率从 0.173 降到 0.048，平均准确率却降了 12 个百分点。少掉的连接带走了什么？",
    "problem": "不同任务修改相同参数时会相互干扰。按碰撞风险把设备分组能减少冲突，但每个小组能学到的任务也变少了。",
    "method": "设备用稀疏掩码和正交设计减少重叠，再按碰撞阈值分组。跨组交换适配器后，推理时根据输入与任务参考向量的匹配程度，选择响应靠前的分量。",
    "takeaway": "消融实验中，分组后平均准确率从 65.6% 降至 53.6%。加入隐式混合专家后，碰撞率保持在 0.048，平均准确率回升至 74.0%。",
    "citation": "Nuocheng Yang, Sihua Wang, Ouwen Huan, Tony Q. S. Quek, Changchuan Yin. Wireless Federated Multi-Task LLM Fine-Tuning via Sparse-and-Orthogonal LoRA. IEEE Transactions on Mobile Computing, 26(1), 650–664, 2027（2026 年在线发表）. https://doi.org/10.1109/TMC.2026.3740159",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3740159"
      }
    ]
  },
  {
    "id": "1230-leotune",
    "articleNo": "1230",
    "articleDate": "2026-12-30",
    "order": 103,
    "title": "卫星快飞出覆盖区了，没训完的 TinyLlama 交给谁？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "TMC",
    "venueGroup": "TMC",
    "paperYear": "2027",
    "paperName": "LeoTune: Task Offloading and Adaptive Migration for Multi-Task Federated Fine-Tuning in LEO Satellite-Terrestrial Integrated Networks",
    "authors": "Yali Lv, Jingpu Duan, Xiaoxi Zhang, Jian Ma, Ke Luo, Tao Zhang, Jiahui Zhou, Shuai Yu, Xiong Li, Xu Chen",
    "cover": "assets/cover-1230-leotune.png",
    "topics": [
      "fine-tuning",
      "multi-task",
      "resource",
      "reinforcement"
    ],
    "topicLabels": [
      "联邦微调",
      "多任务学习",
      "任务迁移",
      "强化学习"
    ],
    "keywords": [
      "LeoTune",
      "低轨卫星",
      "星地融合",
      "TinyLlama",
      "MAPPO",
      "任务卸载"
    ],
    "summary": "卫星还有 30 秒飞出覆盖区，手头的微调只差 20 秒。要留多少时间给下一颗卫星接手？",
    "problem": "多个用户争用同一颗卫星时，任务可能要中途迁移。交接既要传适配器，也要传可卸载的数据，链路最快的卫星未必有足够资源把任务算完。",
    "method": "用户先用置信上界选择卸载卫星，敏感样本留在本地。需要迁移时，用户簇筛掉链路、覆盖或资源不满足要求的候选卫星，再用 MAPPO 协调下一跳。",
    "takeaway": "表 IV 中，LeoTune-Offload 相对 LQ-First 把用户满意率从 55% 提到 65%，卸载算法运行时间也从 1.1 秒增至 488.36 秒。这项耗时衡量求解过程，并非单次星间交接。",
    "citation": "Yali Lv, Jingpu Duan, Xiaoxi Zhang, Jian Ma, Ke Luo, Tao Zhang, Jiahui Zhou, Shuai Yu, Xiong Li, Xu Chen. LeoTune: Task Offloading and Adaptive Migration for Multi-Task Federated Fine-Tuning in LEO Satellite-Terrestrial Integrated Networks. IEEE Transactions on Mobile Computing, 26(1), 2096–2112, 2027（2026 年在线发表）. https://doi.org/10.1109/TMC.2026.3746625",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/TMC.2026.3746625"
      }
    ]
  },
  {
    "id": "1231-hfedlora",
    "articleNo": "1231",
    "articleDate": "2026-12-31",
    "order": 104,
    "title": "同样微调 Qwen 6 步，手机该传 1 次，还是传 3 次？",
    "type": "论文精读",
    "level": "进阶",
    "venue": "JSTSP",
    "venueGroup": "JSTSP",
    "paperYear": "2026",
    "paperName": "DRL-Based Dynamic Optimization for Hierarchical Federated LoRA Fine-Tuning of Foundation Models over Wireless Edge Networks",
    "authors": "Zekai Zhang, Jiayu Zhang, Chaolong Niu, Xiangwang Hou, Haonan Si, Xiao-Ping Zhang",
    "cover": "assets/cover-1231-hfedlora.png",
    "topics": [
      "fine-tuning",
      "lora",
      "resource",
      "reinforcement"
    ],
    "topicLabels": [
      "联邦微调",
      "LoRA",
      "资源优化",
      "强化学习"
    ],
    "keywords": [
      "HFedLoRA",
      "分层联邦学习",
      "Qwen2.5",
      "上行量化",
      "同步间隔",
      "Double-DQN"
    ],
    "summary": "同样做 6 步本地训练，每两步上传一次，还是最后只传一次？除了流量，还要看哪个方案能更早达到目标困惑度。",
    "problem": "手机切换边缘服务器会改变其他设备分到的带宽。同步频率、发射功率和上传位宽又影响传输成功率，单看信号强度很难选好接入点。",
    "method": "云端用 Double DQN 选择同步间隔，边缘侧为候选链路计算功率和位宽，协调器再按资源约束分配设备。策略先在模拟器预训练，再用实际微调反馈更新。",
    "takeaway": "Qwen2.5-7B 实验中，首次达到验证集 PPL 10 时，图中累计用时约 0.9 分钟，客户端合计耗能约 4.1 焦耳。无线和端侧开销由系统模型估算。",
    "citation": "Zekai Zhang, Jiayu Zhang, Chaolong Niu, Xiangwang Hou, Haonan Si, Xiao-Ping Zhang. DRL-Based Dynamic Optimization for Hierarchical Federated LoRA Fine-Tuning of Foundation Models over Wireless Edge Networks. IEEE Journal of Selected Topics in Signal Processing, 2026，已录用，作者版. https://doi.org/10.1109/JSTSP.2026.3754645",
    "links": [
      {
        "label": "论文",
        "url": "https://doi.org/10.1109/JSTSP.2026.3754645"
      }
    ]
  }
];

const topicDefinitions = [
  {
    "id": "all",
    "label": "全部"
  },
  {
    "id": "intro",
    "label": "入门"
  },
  {
    "id": "edge-inference",
    "label": "端侧推理"
  },
  {
    "id": "collaboration",
    "label": "多设备协同"
  },
  {
    "id": "ondevice-tuning",
    "label": "端侧微调"
  },
  {
    "id": "security",
    "label": "端侧安全"
  },
  {
    "id": "lora",
    "label": "LoRA"
  },
  {
    "id": "lyapunov",
    "label": "Lyapunov"
  },
  {
    "id": "sfl",
    "label": "SFL"
  },
  {
    "id": "resource",
    "label": "资源优化"
  },
  {
    "id": "fine-tuning",
    "label": "联邦微调"
  },
  {
    "id": "generalization",
    "label": "泛化正则"
  },
  {
    "id": "rank",
    "label": "异构 Rank"
  },
  {
    "id": "multi-task",
    "label": "多任务 FL"
  },
  {
    "id": "reinforcement",
    "label": "强化学习"
  },
  {
    "id": "quantization",
    "label": "模型量化"
  },
  {
    "id": "data-heterogeneity",
    "label": "数据异构"
  }
];

const routes = [
  {
    "id": "edge-llm",
    "title": "边缘大模型推理线",
    "description": "从内存管理、缓存与模型保护，读到多设备协同推理。",
    "paperIds": [
      "1030-tz-llm",
      "1031-exomem",
      "1102-npugen",
      "1103-cfmoe",
      "1107-cosei",
      "1110-sail",
      "1111-e2llm",
      "1109-defrag",
      "1113-leanstream",
      "1112-ll-ceiot",
      "1114-slimcaching",
      "1115-vlmcache",
      "1116-mzcache",
      "1117-dybap",
      "1118-sereno",
      "1119-crisp",
      "1120-phone-npu",
      "1120-kvswap"
    ]
  },
  {
    "id": "device-collaboration",
    "title": "设备协同线",
    "description": "关注多设备推理、云端辅助与异构资源协作。",
    "paperIds": [
      "1104-heimdallm",
      "1106-fwdllm-plus",
      "1107-cosei",
      "1108-hfedmoe",
      "1110-sail",
      "1111-e2llm",
      "1109-defrag",
      "1112-ll-ceiot",
      "1117-dybap",
      "1122-hsplitlora",
      "1201-cot-lm",
      "1219-fkl",
      "1223-fedwave",
      "1225-paac",
      "1229-wirelesslora"
    ]
  },
  {
    "id": "device-tuning",
    "title": "端侧适配线",
    "description": "从零阶微调、知识编辑到联邦训练。",
    "paperIds": [
      "1101-prism",
      "1104-heimdallm",
      "1105-mobiedit",
      "1106-fwdllm-plus",
      "1217-fedzo"
    ]
  },
  {
    "id": "starter",
    "title": "入门路线",
    "description": "先建立边缘大模型、LoRA 和 Lyapunov 的基本直觉。",
    "paperIds": [
      "512-edge-ai",
      "513-lora-edge",
      "514-lyapunov-intro",
      "610-llm-dt-lyapunov"
    ]
  },
  {
    "id": "lyapunov",
    "title": "Lyapunov 调度线",
    "description": "沿着长期时延、能耗和在线资源调度往下读。",
    "paperIds": [
      "514-lyapunov-intro",
      "515-fedft-bandwidth",
      "516-zo-fedft",
      "516-latency-energy",
      "517-streaming-energy",
      "518-semi-async-sfl",
      "63-freezing-power",
      "1130-lyra-fl"
    ]
  },
  {
    "id": "lora",
    "title": "LoRA 微调线",
    "description": "从参数高效微调走到 experts、Dropout、量化底座和异构 rank。",
    "paperIds": [
      "513-lora-edge",
      "515-fedft-bandwidth",
      "516-zo-fedft",
      "519-fedlease",
      "521-fedlodrop",
      "522-roba-rank-bandwidth",
      "524-fah-qlora",
      "525-fedara",
      "527-flm-topk",
      "530-frlora",
      "531-fed-hello",
      "61-aircomp-lora-disaster",
      "1122-hsplitlora",
      "1124-fedfstq",
      "1127-aflora",
      "1128-fedpipe",
      "1129-uniflow",
      "1218-she-lora",
      "1220-securegate",
      "1221-safe-fedllm",
      "1222-oblivionis",
      "1223-fedwave",
      "1224-psoft",
      "1226-flr-ss",
      "1228-fedquad",
      "1229-wirelesslora",
      "1231-hfedlora"
    ]
  },
  {
    "id": "sfl",
    "title": "Split Learning 线",
    "description": "看模型切分、半异步协同和通信计算联合优化。",
    "paperIds": [
      "518-semi-async-sfl",
      "520-sfl-ga"
    ]
  },
  {
    "id": "resource",
    "title": "系统资源线",
    "description": "串起时延、能耗、rank、带宽、多任务资源配置与客户端选择。",
    "paperIds": [
      "512-edge-ai",
      "514-lyapunov-intro",
      "515-fedft-bandwidth",
      "516-zo-fedft",
      "516-latency-energy",
      "517-streaming-energy",
      "518-semi-async-sfl",
      "520-sfl-ga",
      "521-fedlodrop",
      "522-roba-rank-bandwidth",
      "523-jcsrc",
      "524-fah-qlora",
      "525-fedara",
      "526-kg-cs",
      "527-flm-topk",
      "528-perazzone-lyapunov",
      "529-offsite-tuning",
      "531-fed-hello",
      "61-aircomp-lora-disaster",
      "62-eh-quantization",
      "63-freezing-power",
      "64-sfl-imbalance",
      "65-zorba",
      "66-fedkrso",
      "67-aircomp-dp",
      "610-llm-dt-lyapunov",
      "611-split-ft",
      "614-cmab-stackelberg",
      "617-fedkd",
      "618-dybap",
      "619-coopllm-cache",
      "620-lyapunov-qmix",
      "626-aigc-stackelberg",
      "72-hybridflow",
      "710-smartfed",
      "712-hetcpflora",
      "627-prince",
      "628-prillm",
      "629-keepkv",
      "1031-exomem",
      "1101-prism",
      "1102-npugen",
      "1103-cfmoe",
      "1105-mobiedit",
      "1107-cosei",
      "1108-hfedmoe",
      "1110-sail",
      "1111-e2llm",
      "1109-defrag",
      "1113-leanstream",
      "1112-ll-ceiot",
      "1114-slimcaching",
      "1115-vlmcache",
      "1116-mzcache",
      "1117-dybap",
      "1118-sereno",
      "1119-crisp",
      "1120-kvswap",
      "1122-hsplitlora",
      "1123-fedtunefm",
      "1124-fedfstq",
      "1125-fedsept",
      "1126-pfedmsf",
      "1127-aflora",
      "1128-fedpipe",
      "1129-uniflow",
      "1130-lyra-fl",
      "1201-cot-lm",
      "1202-haflq",
      "1203-fedotab",
      "1204-feddynmask",
      "1205-chainfed",
      "1206-fedproxy",
      "1207-smartfed",
      "1208-feedsign",
      "1209-feddr-lora",
      "1210-la-lora",
      "1211-fedsb",
      "1212-ip-fedlora",
      "1213-fedsea-llama",
      "1214-florg",
      "1215-fedalt",
      "1216-ppfedit",
      "1217-fedzo",
      "1218-she-lora",
      "1219-fkl",
      "1226-flr-ss",
      "1228-fedquad",
      "1229-wirelesslora",
      "1230-leotune",
      "1231-hfedlora"
    ]
  }
];
