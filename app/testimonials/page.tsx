export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Ramesh Kumar",
      feedback:
        "Sri Gayathri Hospital provided excellent care during my surgery. The doctors are highly skilled and the staff is very supportive.",
    },
    {
      name: "Anitha Sharma",
      feedback:
        "I am so thankful for the maternity care I received here. The facilities are modern and very clean.",
    },
    {
      name: "Suresh Reddy",
      feedback:
        "Best neuro care in the city! Dr. Teja Vadlamani and his team are amazing.",
    },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Patient Testimonials</h1>
      <p>Here’s what our patients say about us.</p>
      <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {testimonials.map((test, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#f1f1f1",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <p style={{ fontStyle: "italic" }}>"{test.feedback}"</p>
            <h4 style={{ marginTop: "0.5rem", textAlign: "right" }}>— {test.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}