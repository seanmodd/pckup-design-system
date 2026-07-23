import { Button } from "./Button";
import { Logo } from "./Logo";

export interface TopNavProps {
  inverse?: boolean;
}

export function TopNav({ inverse = false }: TopNavProps) {
  return (
    <header className={`top-nav ${inverse ? "top-nav--inverse" : ""}`}>
      <a className="top-nav__brand" href="#top" aria-label="Pckup home">
        <Logo variant="powered" tone={inverse ? "light" : "dark"} />
      </a>
      <nav className="top-nav__links" aria-label="Design system navigation">
        <a href="#foundations">Foundations</a>
        <a href="#components">Components</a>
        <a href="#product">Product</a>
      </nav>
      <Button variant={inverse ? "secondary" : "primary"}>Create delivery</Button>
    </header>
  );
}
