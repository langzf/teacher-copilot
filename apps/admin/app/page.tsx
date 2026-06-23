import { BarChart3, Database, ShieldCheck } from "lucide-react";

const panels = [
  {
    title: "课程聚合趋势",
    icon: BarChart3,
    body: "仅展示知识点和课程层面的聚合趋势，不提供教师排名或个体学生标签。"
  },
  {
    title: "数据治理",
    icon: Database,
    body: "配置数据保留、删除和导出策略，默认收紧课堂原始内容访问。"
  },
  {
    title: "权限与审计",
    icon: ShieldCheck,
    body: "查看敏感操作审计，包括报告导出、原始内容访问和学生支持内容发布。"
  }
];

export default function AdminHome() {
  return (
    <main className="admin-shell">
      <header className="topbar">
        <div>
          <p className="subtle">管理后台预留</p>
          <h1>Teacher Copilot Admin</h1>
          <p className="subtle">聚合趋势、权限、数据治理。默认不开放教师考核能力。</p>
        </div>
        <span className="badge">
          <ShieldCheck size={16} aria-hidden="true" />
          Aggregate only
        </span>
      </header>

      <section className="grid" aria-label="admin modules">
        {panels.map((panel) => (
          <article className="panel" key={panel.title}>
            <panel.icon size={22} aria-hidden="true" />
            <h2>{panel.title}</h2>
            <p className="subtle">{panel.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
