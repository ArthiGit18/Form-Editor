import React from 'react'

const Testimonials = () => {
  return (
     <section className="testimonials">
      <div className="container">
        <h2 className="text-center">Hear What They Say</h2>

        <div className="row mt-4">
          {[1,2,3].map(i => (
            <div className="col-md-4" key={i}>
              <div className="testimonial-card">
                <p>
                  “FormNX helped us launch forms faster than ever.”
                </p>
                <strong>⭐⭐⭐⭐⭐</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials