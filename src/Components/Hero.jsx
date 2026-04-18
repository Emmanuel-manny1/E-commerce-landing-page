export const Hero = () => {
  return (
    <div className="hero">
      <div className="left-side">
        <h1 className="build">
          Building exactly <br />the e-Commerce website you want.
        </h1>
        <p className="platform">
          WooCommerce is a customizable, open-source eCommerce <br/> platform built on
          WordPress. Get started quickly and make<br/> your way.
        </p>
        <div className="details">
          <button className="str-btn">Start a New Store</button>{" "}
          <span className="custom">or Customize & Extend</span>
        </div>
      </div>
      <div className="right-side-img">
        <img src="/images/IMAGES.png" />
      </div>
    </div>
  );
};
