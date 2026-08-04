import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container not-found-card">
        <Compass size={42} />
        <span>404</span>
        <h1>Այս էջը գրադարանում չգտանք</h1>
        <p>Հղումը կարող է փոխված լինել կամ էջն այլևս հասանելի չէ։</p>
        <Link className="button" to="/">
          <ArrowLeft size={17} /> Վերադառնալ գլխավոր էջ
        </Link>
      </div>
    </section>
  );
}
