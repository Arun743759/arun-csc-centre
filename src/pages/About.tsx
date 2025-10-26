const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">About Arun CSC Centre</h1>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground">
            At Arun CSC Centre, we are committed to bridging the digital divide by providing accessible, 
            reliable, and efficient digital services to the community of Dharmapuri and surrounding areas. 
            Our mission is to make government and private services easily available to everyone.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
          <p className="text-muted-foreground mb-4">
            As an authorized Common Service Centre (CSC), we offer a comprehensive range of services including:
          </p>
          <ul className="list-disc pl-6 text-muted-foreground space-y-2">
            <li>Aadhaar enrollment and updates</li>
            <li>PAN Card applications and corrections</li>
            <li>Passport application assistance</li>
            <li>Voter ID registration</li>
            <li>Ration card services</li>
            <li>RC Book and vehicle registration</li>
            <li>Train ticket booking</li>
            <li>And many more government and private services</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>
          <ul className="list-disc pl-6 text-muted-foreground space-y-2">
            <li>Fast and reliable service processing</li>
            <li>Experienced and trained staff</li>
            <li>Door-step service available</li>
            <li>Transparent pricing</li>
            <li>Customer-focused approach</li>
            <li>Government authorized centre</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;
