export const FeaturesCard = ({ img, title, description, action }) => {
  return (
    <div>
      <img src={img} alt="" />
      <h1 className="title">{title}</h1>
      <p className="description">{description}</p>
      <a className="action" href="#">{action}</a>
    </div>
  );
};
