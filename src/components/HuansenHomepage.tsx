"use client";

import { useEffect, useState } from "react";
import { CornerDownLeft, Mail, MessageCircle } from "lucide-react";
import type { ProjectCase, SkillCard } from "@/types/huansen";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

const email = "1989376972@qq.com";

const navItems = [
  { href: "#about", label: "关于" },
  { href: "#skills", label: "技能" },
  { href: "#projects", label: "项目" },
  { href: "#contact", label: "合作" },
];

const skillCards: SkillCard[] = [
  {
    code: "AI",
    title: "AI Agent 核心",
    subtitle: "智能体系统设计与大模型应用",
    stats: [
      { value: "3+", label: "核心技能" },
      { value: "2", label: "精通" },
      { value: "95%", label: "最高掌握度" },
    ],
    details: [
      { name: "AI Agent 架构设计", level: "精通" },
      { name: "LLM 应用开发", level: "精通" },
      { name: "RAG 检索增强", level: "熟练" },
      { name: "多智能体系统", level: "熟练" },
    ],
  },
  {
    code: "PY",
    title: "Python 工程",
    subtitle: "后端服务、自动化与数据处理",
    stats: [
      { value: "4+", label: "工程方向" },
      { value: "3", label: "项目实践" },
      { value: "92%", label: "稳定交付" },
    ],
    details: [
      { name: "FastAPI / Flask 服务开发", level: "熟练" },
      { name: "异步任务与自动化脚本", level: "熟练" },
      { name: "数据清洗与流程编排", level: "熟练" },
      { name: "测试与部署基础", level: "了解" },
    ],
  },
  {
    code: "RG",
    title: "RAG 与知识库",
    subtitle: "检索、上下文记忆与问答增强",
    stats: [
      { value: "10k+", label: "文档处理" },
      { value: "2", label: "方案沉淀" },
      { value: "90%", label: "召回优化" },
    ],
    details: [
      { name: "向量检索与重排", level: "熟练" },
      { name: "知识库切片策略", level: "熟练" },
      { name: "上下文压缩与记忆", level: "熟练" },
      { name: "评测集构建", level: "了解" },
    ],
  },
  {
    code: "SD",
    title: "System Design",
    subtitle: "从原型到可维护产品架构",
    stats: [
      { value: "5+", label: "模块拆解" },
      { value: "3", label: "技术栈" },
      { value: "88%", label: "可扩展性" },
    ],
    details: [
      { name: "需求建模与任务拆分", level: "熟练" },
      { name: "接口设计与状态管理", level: "熟练" },
      { name: "可观测性与日志", level: "了解" },
      { name: "前后端协作流程", level: "熟练" },
    ],
  },
];

const projects: ProjectCase[] = [
  {
    title: "基于自适应时空推理引导的性别平等视频生成",
    tags: ["科研", "Diffusion Model", "文生图/文生视频", "可控生成"],
    description: "针对当前文本到视频扩散模型中普遍存在的职业性别偏见问题，以及现有图像去偏方法在视频时空维度控制力弱、缺乏自适应策略的痛点，提出了一种名为 FairGEN 的性别公平文生视频框架。",
    year: "2025.06-2025.12",
    coreTech:
      " ● 设计时空概念学习模块提取性别概念在模型内部的时空演变特征，以此来对视频生成过程进行引导干预。\n\
        ● 设计双分支注意力机制分析提示词与不同性别间的语义交互，在生成过程中自适应选择最优干预策略。\n\
        ● 在主流数据集(Vbench++)上，我们的方法在公平生成方面和视频质量保留方面均达到了SOTA水平。",
  },
  {
    title: "基于多工具调用的开放域问答智能体",
    tags: ["Agent设计", "ReAct", "多层记忆机制"],
    description: "自研OpenQA Agent框架构建Tool Use交互问答智能体，集成旅游规划、通用搜索、股票查询等40多个API，实现工具智能编排和调度，回答用户的开放域问题。",
    year: "2024.10-2025.12",
    coreTech:
      " ● 工具检索与Skill封装:基于SSE协议连接远程MCP服务端获取工具，根据用户Query意图在API库里进行混合检索召回相关API，汇总后通过大模型进行筛选过滤，避免过长上下文；实现可插拔的旅游策略规划Skill。\n\
        ● Mutil-Agent设计:使用LangGraph框架基于ReAct架构实现Agent Loop调度大模型与多个API进行完成复杂的用户问题；对于复杂多工具问题使用task机制调度子Agent执行。\n\
        ● 双层记忆与上下文管理:实现短期对话历史缓存，长期对话记忆压缩用户画像和实体事实于MEMORY.md，以及实现向量记忆检索相关对话历史，并且在用户多轮对话中实现动态阈值压缩存储避免上下文爆炸。\n\
        ● 工程优化:设计重复工具调度过滤、参数缺失、失败工具调用重试、跳出多轮对话等完善Agent推理流程。集成Claude Code 沙箱方案，使用Anthropic sandbox-runtime提供文件权限和网络权限隔离。",
  },
  {
    title: "口袋医生-医学诊疗智能体",
    tags: ["强化学习", "Agentic SF", "GRPO/ReST","RAG"],
    description: "基于Qwen2.5-7B与LangGraph设计并实现医学诊疗智能体，构建了以Agentic SFT为基础、以ReST为主线的优化框架，提升模型在医疗场景下回答的可解释性、安全性与准确性。",
    year: "2025.09-2025.12",
    coreTech:
    " ● Agent轨迹监督建模:将多轮问诊轨迹转化为包含思维链、工具调用、结构化结果和最终回复的监督样本，设计面向Agent行为的 SFT 数据表示，使模型学习“推理—调用工具—组织输出”的完整决策模式。\n\
      ● ReST优化框架:实现基于多样本采样和奖励筛选的ReST训练流程，对每个prompt生成多条候选回答，依据综合reward选择高质量轨迹回灌训练，在无需在线RL的条件下提升模型输出质量与稳定性。\n\
      ● 奖励设计与对齐:设计多维奖励函数，从工具调用合理性、格式一致性、安全约束、推理质量等方面对模型输出进行细粒度评价，提升后训练目标与真实Agent任务的一致性。\n\
      ● 训练数据飞轮:构建“评测—失败挖掘—样本增强—质控过滤—重新训练”的数据飞轮，将错误案例持续沉淀为hard cases和增量SFT/GRPO数据，提升模型在医学复杂案例上的泛化能力。\n\
      ● 多维评测体系:建立覆盖任务完成度、工具F1、轨迹效率、推理质量等多维度组成的评测框架，构建50 Synth+20 Hard+30 CMB三层评测集，为模型迭代提供可量化反馈；训练后模型推理综合分提升5.3%。",
  },
];

export function HuansenHomepage() {
  const [flippedProjects, setFlippedProjects] = useState<Record<string, boolean>>({});

  const toggleProjectTech = (projectKey: string) => {
    setFlippedProjects((current) => ({ ...current, [projectKey]: !current[projectKey] }));
  };

  useEffect(() => {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    let audioCtx: AudioContext | null = null;
    let frameId = 0;
    let hoverInterval: ReturnType<typeof setInterval> | null = null;
    let statueInterval: ReturnType<typeof setInterval> | null = null;

    const initAudio = () => {
      if (!AudioCtor) return null;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === "suspended") void audioCtx.resume();
      return audioCtx;
    };

    const playFlipSound = () => {
      const ctx = initAudio();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + 0.28);
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    };

    const playCopySound = () => {
      const ctx = initAudio();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.22);
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.34);
    };

    const heroSection = document.getElementById("about");
    const layerHover = document.getElementById("layerHover");
    const groupBase = document.getElementById("groupBase");
    const groupHover = document.getElementById("groupHover");
    const transPrefix = document.getElementById("transPrefix");
    const transName = document.getElementById("transName");
    const languageCombos = [
      { prefix: "你好，我是", name: "曾航" },
    ];
    let isHovering = false;
    let targetRotateX = 0;
    let targetRotateY = 0;
    let currentRotateX = 0;
    let currentRotateY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let currentRadius = 0;
    let targetRadius = 0;
    let lastClientX = -1000;
    let lastClientY = -1000;
    let globalMouseX = -1000;
    let globalMouseY = -1000;
    let heroWidth = window.innerWidth;
    let heroHeight = window.innerHeight;

    const changeLanguage = () => {
      const randomCombo = languageCombos[Math.floor(Math.random() * languageCombos.length)];
      if (transPrefix) transPrefix.innerText = randomCombo.prefix;
      if (transName) transName.innerText = randomCombo.name;
    };

    const handleInteraction = (clientX: number, clientY: number) => {
      if (!heroSection || !layerHover) return;
      const heroRect = heroSection.getBoundingClientRect();
      heroWidth = heroRect.width;
      heroHeight = heroRect.height;
      globalMouseX = clientX - heroRect.left;
      globalMouseY = clientY - heroRect.top;

      const groupWidth = heroRect.width * 0.96;
      const groupHeight = heroRect.height * 0.72;
      const groupLeft = (heroRect.width - groupWidth) / 2;
      const groupTop = (heroRect.height - groupHeight) / 2;
      const safeMargin = Math.min(145, heroRect.width * 0.18);
      const inBounds =
        globalMouseX >= Math.max(groupLeft, safeMargin) &&
        globalMouseX <= Math.min(groupLeft + groupWidth, heroRect.width - safeMargin) &&
        globalMouseY >= Math.max(groupTop, safeMargin) &&
        globalMouseY <= Math.min(groupTop + groupHeight, heroRect.height - safeMargin);

      if (inBounds) {
        targetRotateX = (heroRect.top + heroRect.height / 2 - clientY) / 25;
        targetRotateY = (clientX - (heroRect.left + heroRect.width / 2)) / 25;
        if (!isHovering) {
          layerHover.style.opacity = "1";
          targetRadius = 140;
          isHovering = true;
          changeLanguage();
          hoverInterval = setInterval(changeLanguage, 750);
        }
      } else {
        targetRotateX = 0;
        targetRotateY = 0;
        if (isHovering) {
          layerHover.style.opacity = "0";
          targetRadius = 0;
          isHovering = false;
          if (hoverInterval) clearInterval(hoverInterval);
        }
      }
    };

    const animate3D = () => {
      velocityX += (targetRotateX - currentRotateX) * 0.04;
      velocityY += (targetRotateY - currentRotateY) * 0.04;
      velocityX *= 0.82;
      velocityY *= 0.82;
      currentRotateX += velocityX;
      currentRotateY += velocityY;
      const transformString = `rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg)`;
      if (groupBase) groupBase.style.transform = transformString;
      if (groupHover) groupHover.style.transform = transformString;
      if (layerHover) {
        currentRadius += (targetRadius - currentRadius) * 0.15;
        layerHover.style.setProperty("--circle-size", `${currentRadius}px`);
        layerHover.style.setProperty("--mouse-x", `${Math.max(currentRadius, Math.min(heroWidth - currentRadius, globalMouseX))}px`);
        layerHover.style.setProperty("--mouse-y", `${Math.max(currentRadius, Math.min(heroHeight - currentRadius, globalMouseY))}px`);
      }
      frameId = requestAnimationFrame(animate3D);
    };
    animate3D();

    const handleMouseMove = (event: MouseEvent) => {
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      handleInteraction(lastClientX, lastClientY);
    };
    const handleScroll = () => {
      if (lastClientX !== -1000) handleInteraction(lastClientX, lastClientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    const skillElements = document.querySelectorAll(".career-skill-card");
    skillElements.forEach((card) => card.addEventListener("mouseenter", playFlipSound));

    const navLinks = [...document.querySelectorAll<HTMLAnchorElement>(".career-nav-link")];
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") || ""))
      .filter(Boolean) as HTMLElement[];
    const navObserver = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!active) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${active.target.id}`);
        });
      },
      { threshold: 0.4 },
    );
    sections.forEach((section) => navObserver.observe(section));

    const revealTargets = document.querySelectorAll(".section-heading, .reveal-item");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" },
    );
    revealTargets.forEach((target) => revealObserver.observe(target));

    const countTargets = document.querySelectorAll<HTMLElement>(".skill-stat strong[data-count-target]");
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.dataset.counted === "true") return;
          el.dataset.counted = "true";
          const target = Number(el.dataset.countTarget || "0");
          const suffix = el.dataset.countSuffix || "";
          const duration = 1800;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.55 },
    );
    countTargets.forEach((target) => countObserver.observe(target));

    const rainTop = document.getElementById("statueRainTop");
    const rainBottom = document.getElementById("statueRainBottom");
    const statueTemplates = [
      {
        type: "david",
        svg: '<svg viewBox="0 0 100 120"><path d="M20,40 Q50,0 80,40 L75,80 Q50,110 25,80 Z"/><path d="M40,50 L45,55 M55,50 L50,55 M40,65 L60,65 Q50,75 40,65" stroke-linecap="round"/></svg>',
      },
      {
        type: "venus",
        svg: '<svg viewBox="0 0 100 120"><path d="M30,30 Q50,0 70,30 L75,70 L25,70 Z"/><circle cx="40" cy="45" r="5"/><circle cx="60" cy="55" r="5"/><circle cx="50" cy="35" r="5"/></svg>',
      },
      {
        type: "column",
        svg: '<svg viewBox="0 0 100 120"><path d="M15,10 L85,10 L80,100 L20,100 Z M15,5 L85,5 L85,15 L15,15 Z M20,105 L80,105 L80,115 L20,115 Z"/></svg>',
      },
      {
        type: "spark",
        svg: '<svg viewBox="0 0 100 100"><path d="M50 4 L61 36 L95 36 L67 56 L78 90 L50 69 L22 90 L33 56 L5 36 L39 36 Z"/></svg>',
      },
    ];
    const createStatue = (immediate = false) => {
      if (!rainTop || !rainBottom) return;
      const template = statueTemplates[Math.floor(Math.random() * statueTemplates.length)];
      const topItem = document.createElement("div");
      const bottomItem = document.createElement("div");
      topItem.className = `falling-statue statue-${template.type}`;
      bottomItem.className = `falling-statue statue-${template.type} statue-yellow-mode`;
      topItem.innerHTML = template.svg;
      bottomItem.innerHTML = template.svg;
      const size = Math.random() * 42 + 58;
      const left = Math.random() * 92;
      const duration = Math.random() * 3 + 4;
      const delay = immediate ? 0 : Math.random() * 1.2;
      [topItem, bottomItem].forEach((item) => {
        item.style.width = `${size}px`;
        item.style.left = `${left}%`;
        item.style.animationDuration = `${duration}s`;
        item.style.animationDelay = `${delay}s`;
      });
      rainTop.appendChild(topItem);
      rainBottom.appendChild(bottomItem);
      topItem.addEventListener("animationend", () => {
        topItem.remove();
        bottomItem.remove();
      });
    };
    const toggleFallingObjects = () => {
      if (document.body.classList.contains("pop-theme")) {
        if (!statueInterval) {
          createStatue(true);
          statueInterval = setInterval(() => createStatue(false), 1400);
        }
      } else if (statueInterval) {
        clearInterval(statueInterval);
        statueInterval = null;
        if (rainTop) rainTop.innerHTML = "";
        if (rainBottom) rainBottom.innerHTML = "";
      }
    };

    const themeSwitch = document.getElementById("themeSwitch");
    const handleThemeClick = () => {
      document.body.classList.toggle("pop-theme");
      toggleFallingObjects();
    };
    themeSwitch?.addEventListener("click", handleThemeClick);

    const footerArea = document.getElementById("contact");
    const contactPanel = document.getElementById("contactPanel");
    const copyToast = document.getElementById("copyToast");
    let toastTimer: ReturnType<typeof setTimeout> | null = null;
    const footerMove = (event: MouseEvent) => {
      if (!contactPanel) return;
      const rect = contactPanel.getBoundingClientRect();
      const distX = event.clientX - (rect.left + rect.width / 2);
      const distY = event.clientY - (rect.top + rect.height / 2);
      contactPanel.style.transform =
        Math.hypot(distX, distY) < 420
          ? `translate(${distX * 0.03}px, ${distY * 0.05}px) rotate(${distX * 0.002}deg)`
          : "translate(0px, 0px) rotate(0deg)";
    };
    const footerLeave = () => {
      if (contactPanel) contactPanel.style.transform = "translate(0px, 0px) rotate(0deg)";
    };
    const showCopyToast = (message: string) => {
      playCopySound();
      if (toastTimer) clearTimeout(toastTimer);
      if (copyToast) copyToast.textContent = message;
      copyToast?.classList.add("show");
      toastTimer = setTimeout(() => {
        copyToast?.classList.remove("show");
      }, 2000);
    };
    const copyEmail = () => {
      const showToast = () => {
        showCopyToast("邮箱已复制");
      };
      if (navigator.clipboard) {
        void navigator.clipboard.writeText(email).then(showToast, showToast);
      } else {
        showToast();
      }
    };
    const copyWechat = () => {
      const showToast = () => {
        showCopyToast("微信号已复制");
      };
      if (navigator.clipboard) {
        void navigator.clipboard.writeText("15922800972").then(showToast, showToast);
      } else {
        showToast();
      }
    };
    footerArea?.addEventListener("mousemove", footerMove);
    footerArea?.addEventListener("mouseleave", footerLeave);
    document.getElementById("copyEmailButton")?.addEventListener("click", copyEmail);
    document.getElementById("copyWechatButton")?.addEventListener("click", copyWechat);

    return () => {
      if (hoverInterval) clearInterval(hoverInterval);
      if (statueInterval) clearInterval(statueInterval);
      if (toastTimer) clearTimeout(toastTimer);
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      skillElements.forEach((card) => card.removeEventListener("mouseenter", playFlipSound));
      navObserver.disconnect();
      revealObserver.disconnect();
      countObserver.disconnect();
      document.body.classList.remove("pop-theme");
      if (rainTop) rainTop.innerHTML = "";
      if (rainBottom) rainBottom.innerHTML = "";
      themeSwitch?.removeEventListener("click", handleThemeClick);
      footerArea?.removeEventListener("mousemove", footerMove);
      footerArea?.removeEventListener("mouseleave", footerLeave);
      document.getElementById("copyEmailButton")?.removeEventListener("click", copyEmail);
      document.getElementById("copyWechatButton")?.removeEventListener("click", copyWechat);
    };
  }, []);

  return (
    <main className="career-site">
      <header className="career-topbar">
        <a className="career-brand" href="#about" aria-label="Back to top">
          BARNEY
        </a>
        <nav className="career-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a className="career-nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="career-meta">
          <span>四川 自贡</span>
          <div className="theme-switch" id="themeSwitch" aria-label="切换页面风格" role="button" tabIndex={0}>
            <div className="thumb" />
          </div>
        </div>
      </header>

      <div className="statue-layer" id="statueRainTop" />
      <div className="statue-layer" id="statueRainBottom" />

      <section className="hero-section career-about" id="about">
        <div className="layer layer-base" id="layerBase">
          <div className="hero-group" id="groupBase">
            <div className="text-wrapper">
              <span className="text-thin">HELLO, I AM</span>
              <span className="text-bold">Barney</span>
            </div>
            <div className="about-brief">
              <span>AI Agent 工程师</span>
              <span>RL / RAG / AIGC</span>
              <span>期待与志同道合的伙伴一起，创造有意义的 AI 产品。</span>
            </div>
          </div>
          <ScrollIndicator />
        </div>

        <div className="layer layer-hover" id="layerHover">
          <div className="hero-group" id="groupHover">
            <div className="text-wrapper">
              <span className="text-thin" id="transPrefix">
                你好，我是
              </span>
              <span className="text-bold" id="transName">
                Barney
              </span>
            </div>
            <div className="subtitle">23 岁 / 四川自贡 / AI Agent Engineer</div>
          </div>
          <ScrollIndicator />
        </div>
      </section>

      <section className="career-section skills-section" id="skills">
        <SectionHeading title="专业技能" />
        <div className="career-skill-list">
          {skillCards.map((skill) => (
            <article className="career-skill-card reveal-item" key={skill.code}>
              <div className="career-skill-inner">
                <div className="career-skill-face career-skill-front">
                  <SkillHeader skill={skill} />
                  <div className="skill-divider" />
                  <div className="skill-stats">
                    {skill.stats.map((stat) => {
                      const count = getCountParts(stat.value);
                      return (
                        <div className="skill-stat" key={`${skill.code}-${stat.label}`}>
                          <strong data-count-target={count.target} data-count-suffix={count.suffix}>
                            0{count.suffix}
                          </strong>
                        <span>{stat.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="career-skill-face career-skill-back">
                  <SkillHeader skill={skill} />
                  <div className="skill-detail-list">
                    {skill.details.map((detail) => (
                      <div className="skill-detail-row" key={`${skill.code}-${detail.name}`}>
                        <span>{detail.name}</span>
                        <em>{detail.level}</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="career-section projects-section" id="projects">
        <SectionHeading title="项目经历" />
        <div className="project-list">
          {projects.map((project, index) => {
            const projectKey = `${project.year}-${index}`;
            const isFlipped = Boolean(flippedProjects[projectKey]);

            return (
              <article className={`project-card reveal-item is-visible${isFlipped ? " is-flipped" : ""}`} key={projectKey}>
                <div className="project-card-inner">
                  <div className="project-card-face project-card-front" aria-hidden={isFlipped}>
                    <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{project.title}</h3>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={`${project.title}-${tag}`}>{tag}</span>
                      ))}
                    </div>
                    <p>{project.description}</p>
                    <div className="project-year">{project.year}</div>
                    <button
                      className="project-tech-toggle"
                      type="button"
                      aria-expanded={isFlipped}
                      onClick={() => toggleProjectTech(projectKey)}
                    >
                      核心技术 &gt;
                    </button>
                  </div>
                  <div className="project-card-face project-card-back" aria-hidden={!isFlipped}>
                    <div className="project-back-head">
                      <button
                        className="project-tech-return"
                        type="button"
                        aria-label={`返回${project.title}项目概览`}
                        onClick={() => toggleProjectTech(projectKey)}
                      >
                        <CornerDownLeft aria-hidden="true" />
                        <span>返回</span>
                      </button>
                    </div>
                    <div className="project-tech-copy">
                      {Array.isArray(project.coreTech) ? (
                        <ul>
                          {project.coreTech.map((item) => (
                            <li key={`${project.title}-${item}`}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        project.coreTech
                          .split("\n")
                          .filter((line) => line.trim().length > 0)
                          .map((line) => <p key={`${project.title}-${line}`}>{line}</p>)
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="career-section contact-section" id="contact">
        <SectionHeading title="快乐合作" />
        <div className="contact-intro">
          <p>期待与志同道合的伙伴一起，创造有意义的 AI 产品。</p>
          <ul>
            <li>坐标：四川自贡</li>
            <li>求职意向：AI Agent / AIGC算法 / 大模型算法</li>
          </ul>
          <div className="contact-tags">
            <span>强化学习</span>
            <span>文生图/文生视频</span>
            <span>AI Agent</span>
            <span>LLM</span>
            <span>RAG</span>
            <span>AIGC</span>
          </div>
        </div>
        <div className="contact-panel" id="contactPanel">
          <h3>快速联系</h3>
          <label>
            <span>您的姓名</span>
            <input aria-label="您的姓名" />
          </label>
          <label>
            <span>邮箱地址</span>
            <input type="email" aria-label="邮箱地址" />
          </label>
          <label>
            <span>留言内容</span>
            <textarea aria-label="留言内容" rows={3} />
          </label>
          <div className="contact-action-row">
            <ArrowPulse className="dynamic-arrow arrow-left" />
            <a className="contact-submit" href={`mailto:${email}`} id="copyEmailButton">
              发送消息 <ArrowIcon />
            </a>
            <ArrowPulse className="dynamic-arrow arrow-right" />
          </div>
          <div className="copy-toast" id="copyToast">
            邮箱已复制
          </div>
        </div>
        <div className="contact-methods reveal-item">
          <h3>联系方式</h3>
          <div className="contact-method-grid">
            <a className="contact-method-card" href="mailto:1989376972@qq.com">
              <span className="contact-method-icon">
                <Mail aria-hidden="true" />
              </span>
              <strong>邮箱联系</strong>
              <em>1989376972@qq.com</em>
              <small>点击发送邮件</small>
            </a>
            <a className="contact-method-card" href="https://github.com/bounniey" target="_blank" rel="noreferrer">
              <span className="contact-method-icon">
                <GitHubMark />
              </span>
              <strong>GitHub</strong>
              <em>bounniey</em>
              <small>点击访问主页</small>
            </a>
            <button className="contact-method-card" id="copyWechatButton" type="button">
              <span className="contact-method-icon">
                <MessageCircle aria-hidden="true" />
              </span>
              <strong>微信 / WeChat</strong>
              <em>15922800972</em>
              <small>点击复制微信号</small>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="section-heading">
      <h2>
        {[...title].map((char, index) => (
          <span className="section-title-char" style={{ transitionDelay: `${index * 70}ms` }} key={`${char}-${index}`}>
            {char}
          </span>
        ))}
      </h2>
      <span />
    </div>
  );
}

function getCountParts(value: string) {
  const match = value.match(/\d+/);
  const target = match ? Number(match[0]) : 0;
  const suffix = match ? value.slice(match[0].length) : "";
  return { target, suffix };
}

function SkillHeader({ skill }: { skill: SkillCard }) {
  return (
    <div className="skill-header">
      <span className="skill-code">{skill.code}</span>
      <div>
        <h3>{skill.title}</h3>
        <p>{skill.subtitle}</p>
      </div>
    </div>
  );
}

function ScrollIndicator() {
  return (
    <div className="scroll-indicator">
      <div className="scroll-text">Scroll</div>
      <div className="scroll-line-box">
        <div className="scroll-line-inner" />
      </div>
      <svg className="pop-arrow" viewBox="0 0 40 50" aria-hidden="true">
        <path d="M10,0 L30,0 L30,20 L40,20 L20,50 L0,20 L10,20 Z" fill="#E91E63" stroke="#000" strokeWidth="4" strokeLinejoin="miter" />
      </svg>
    </div>
  );
}

function ArrowPulse({ className }: { className: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 10h10V4l8 8-8 8v-6H4z" />
      </svg>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10h10V4l8 8-8 8v-6H4z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.28 9.28 0 0 1 12 6.97c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.95.68 1.91 0 1.38-.01 2.49-.01 2.83 0 .27.18.59.69.49A10.16 10.16 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}
