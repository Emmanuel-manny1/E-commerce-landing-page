import { NavBar } from "./NavBar";
import { Auth } from "./Auth";
export const Header = () => {
  return (
    <div className="header">
      <img src="/images/YARA.png" />
      <NavBar />
      <Auth />
    </div>
  );
};
