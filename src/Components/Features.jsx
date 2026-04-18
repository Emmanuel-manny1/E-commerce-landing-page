import { FeaturesCard } from "./Features-card";
export const Features = () => {
  return (
    <section class="features-container">
      <div className="text">
        <h1 className="e-commerce">Your e-Commerce <br/>made simple</h1>
      </div>
      <div className="cards">
        <div className="card-1">
          <FeaturesCard
            title={"All You Need To Start"}
            description={
              "Add Woocommerce plugin to any WordPress site and set up a new store in minutes."
            }
            action={"Ecommerce for wordpress"}
            img={"/images/Frame-58.png"}
          />
        </div>

        <div className="card-2">
          <FeaturesCard
            title={"Customize and Extend"}
            description={
              "From Subscription to gym classes to luxury cars, WooCommerce is fully customizable."
            }
            action={"Browse Extension"}
            img={"/images/Frame-59.png"}
          />
        </div>

        <div className="card-3">
          <FeaturesCard
            title={"Active Community"}
            description={
              "WooCommerce is one of the fastest-growing eCommerce communities."
            }
            action={"Check Our Form"}
            img={"/images/Frame-60.png"}
          />
        </div>
      </div>
    </section>
  );
};
