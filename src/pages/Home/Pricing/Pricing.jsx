import "./Pricing.scss";

export function Pricing() {
  const plans = [
    { id: 1, title: "Basic", month: "3month", price: "$15.140", bg: "basic" },
    {
      id: 2,
      title: "Suggested",
      month: "6month",
      oldPrice: "$24.990",
      price: "$22.990",
      bg: "suggested",
      active: true,
    },
    {
      id: 3,
      title: "Premium",
      month: "12month",
      price: "$35.199",
      bg: "premium",
    },
  ];

  return (
    <section id="Pricing">
      <div className="pricing">
        {plans.map((item) => (
          <div key={item.id} className={`card ${item.bg}`}>
            <h2>{item.title}</h2>
            <p className="month">{item.month}</p>

            <div className="priceBox">
              {item.oldPrice && <h3 className="old">{item.oldPrice}</h3>}
              <h3>{item.price}</h3>
              <p className="cancel">• Cancel anytime</p>
              <button>🛍 CONTIUNE</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
