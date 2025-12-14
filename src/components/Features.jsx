import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const data = [
  'Text, Email & Number fields',
  'Conditional logic',
  'File upload',
  'Payment integration'
];


const Features = () => {
  return (
     <section className="features">
      <div className="container">
        <h2 className="text-center">Complete Set of Form Fields</h2>

        <div className="row mt-4">
          {data.map((item, i) => (
            <div className="col-md-3" key={i}>
              <CheckCircleIcon />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features