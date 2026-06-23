import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  ListChecks,
  SearchCheck,
  Upload
} from "lucide-react";

const supportNeeds = [
  {
    concept: "判别式与根的数量关系",
    status: "建议复核",
    supportType: "基础概念解释",
    evidence: "课堂提问 2 条，小测证据 1 条",
    suggestion: "下节课开头补充一个图像化例子，帮助学生区分 Δ > 0、Δ = 0、Δ < 0。"
  },
  {
    concept: "求根公式使用步骤",
    status: "已确认",
    supportType: "步骤拆解",
    evidence: "练习反馈显示代入步骤容易混淆",
    suggestion: "保留板书中的分步格式，并增加一道同结构变式练习。"
  }
];

const timeline = [
  {
    time: "08:12",
    title: "讲解判别式概念",
    detail: "系统识别为概念讲解片段，关联一元二次方程判别式。"
  },
  {
    time: "18:40",
    title: "学生追问根的数量",
    detail: "该问题与后续小测错误有关联，已生成证据卡片。"
  },
  {
    time: "32:05",
    title: "课堂练习讲评",
    detail: "多个错误集中在代入求根公式的第二步。"
  }
];

const navItems = [
  { label: "课堂", icon: BookOpen, active: true },
  { label: "证据", icon: SearchCheck, active: false },
  { label: "行动", icon: ListChecks, active: false },
  { label: "设置", icon: ClipboardCheck, active: false }
];

export default function Home() {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Teacher Copilot navigation">
        <div className="brand">
          <span className="brand-mark">
            <BookOpen size={20} aria-hidden="true" />
          </span>
          <span>Teacher Copilot</span>
        </div>
        <nav className="nav">
          {navItems.map((item) => (
            <a className={`nav-link${item.active ? " active" : ""}`} href="#" key={item.label}>
              <item.icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">课后复盘草案</p>
            <h1>一元二次方程判别式</h1>
            <p className="subtle">初三数学 2 班 · 2026-06-23 · 数据源：课堂转写、课件、小测</p>
          </div>
          <div className="action-row" aria-label="lesson actions">
            <button className="button secondary" type="button">
              <Upload size={18} aria-hidden="true" />
              上传资料
            </button>
            <button className="button" type="button">
              <CheckCircle2 size={18} aria-hidden="true" />
              开始复核
            </button>
          </div>
        </header>

        <section className="metric-row" aria-label="lesson summary">
          <div className="metric">
            <div className="metric-value">6</div>
            <div className="metric-label">识别知识点</div>
          </div>
          <div className="metric">
            <div className="metric-value">3</div>
            <div className="metric-label">待复核事项</div>
          </div>
          <div className="metric">
            <div className="metric-value">8</div>
            <div className="metric-label">证据卡片</div>
          </div>
          <div className="metric">
            <div className="metric-value">4</div>
            <div className="metric-label">行动建议</div>
          </div>
        </section>

        <div className="dashboard-grid">
          <section className="panel" aria-labelledby="support-needs-title">
            <div className="panel-header">
              <div>
                <h2 id="support-needs-title">知识点支持需求</h2>
                <p className="subtle">所有建议都可回看证据，并由教师确认或修正。</p>
              </div>
              <span className="badge review">3 项待复核</span>
            </div>
            <div className="panel-body">
              <div className="item-list">
                {supportNeeds.map((item) => (
                  <article className="item-card" key={item.concept}>
                    <div className="item-card-header">
                      <div>
                        <h3>{item.concept}</h3>
                        <p className="subtle">{item.supportType}</p>
                      </div>
                      <span className={`badge ${item.status === "已确认" ? "confirmed" : "review"}`}>
                        {item.status}
                      </span>
                    </div>
                    <p>{item.suggestion}</p>
                    <p className="evidence-line">
                      <FileText size={16} aria-hidden="true" />
                      {item.evidence}
                    </p>
                    <div className="action-row">
                      <button className="text-button" type="button">
                        <SearchCheck size={16} aria-hidden="true" />
                        查看证据
                      </button>
                      <button className="text-button" type="button">
                        <CheckCircle2 size={16} aria-hidden="true" />
                        确认
                      </button>
                      <button className="text-button" type="button">
                        <ClipboardCheck size={16} aria-hidden="true" />
                        修改
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <aside className="panel" aria-labelledby="timeline-title">
            <div className="panel-header">
              <div>
                <h2 id="timeline-title">课堂证据时间流</h2>
                <p className="subtle">按时间回看课堂中的关键证据。</p>
              </div>
            </div>
            <div className="panel-body">
              <div className="timeline">
                {timeline.map((item) => (
                  <div className="timeline-item" key={item.time}>
                    <div className="time">{item.time}</div>
                    <div>
                      <h3>{item.title}</h3>
                      <p className="subtle">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="panel" style={{ marginTop: 18 }} aria-labelledby="actions-title">
          <div className="panel-header">
            <div>
              <h2 id="actions-title">教学行动建议</h2>
              <p className="subtle">建议仅供教师复核和调整，不自动发布给学生。</p>
            </div>
          </div>
          <div className="panel-body">
            <div className="notice">
              当前证据显示“判别式与根的数量关系”需要教师复核。建议下节课开头安排 5 分钟回顾，并补充一道基础判断题。
            </div>
            <div className="action-row">
              <button className="button" type="button">
                <Lightbulb size={18} aria-hidden="true" />
                采用建议
              </button>
              <button className="button secondary" type="button">
                <ClipboardCheck size={18} aria-hidden="true" />
                编辑建议
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
