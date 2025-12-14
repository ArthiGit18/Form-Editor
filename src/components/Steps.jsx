const steps = [
  { title: 'Build', desc: 'Drag & drop fields easily' },
  { title: 'Design', desc: 'Customize look & feel' },
  { title: 'Publish', desc: 'Share instantly' }
];


const Steps = () => {
  return (
    <section className="steps">
      <div className="container">
        <h2 className="text-center">Your form ready in 3 steps</h2>

        <div className="row mt-4">
          {steps.map((s, i) => (
            <div className="col-md-4" key={i}>
              <div className="step-card">
                <span>{i + 1}</span>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Steps