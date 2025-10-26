const Terms = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      
      <div className="prose max-w-none text-muted-foreground space-y-6">
        <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Agreement to Terms</h2>
          <p>
            By accessing and using the services of Arun CSC Centre, you agree to be bound by these 
            Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Services</h2>
          <p>
            We provide various government and private digital services. The availability and processing 
            time of services may vary based on government systems and requirements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate and complete information</li>
            <li>Submit required documents in proper format</li>
            <li>Pay applicable fees as per the service charges</li>
            <li>Comply with all relevant laws and regulations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Limitation of Liability</h2>
          <p>
            Arun CSC Centre acts as an intermediary for government and private services. We are not 
            responsible for delays or rejections caused by government systems or incorrect information 
            provided by users.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Contact Information</h2>
          <p>
            For any questions regarding these terms, please contact us at our centre or 
            call +91-9876543210.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Terms;
