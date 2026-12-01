
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/slices/appSlice";
import FeatureCard from "../components/FeatureCard";

const data = [
  { icon: "01", title: "Routing", description: "Organized application routes." },
  { icon: "02", title: "State", description: "Redux Toolkit state management." },
  { icon: "03", title: "Scale", description: "Reusable React architecture." }
];

export default function Home() {
  const theme = useSelector((state) => state.app.theme);
  const dispatch = useDispatch();

  return (
    <main
  className="page"
  style={{
    background: theme === "dark" ? "#0b0b16" : "#f1f5f9",
    color: theme === "dark" ? "#ffffff" : "#111827",
    minHeight: "100vh",
    transition: "all 0.3s ease"
  }}>
      <p className="eyebrow">DEVELOPER WORKSPACE</p>

      <h1>Start with structure.<br />Build without limits.</h1>

      <p className="lead">
        Your React foundation is ready.
      </p>

      <button onClick={() => dispatch(toggleTheme())}>
        Switch Theme: {theme}
      </button>

      <section className="grid">
        {data.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </section>
    </main>
  );
}
