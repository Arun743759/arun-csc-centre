const Privacy = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose max-w-none text-muted-foreground space-y-6">
        <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Information We Collect</h2>
          <p>
            We collect information that you provide directly to us when using our services, including 
            but not limited to personal identification documents, contact information, and service-related data.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Process your service requests</li>
            <li>Communicate with you about your applications</li>
            <li>Comply with legal requirements</li>
            <li>Improve our services</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information from 
            unauthorized access, alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at our centre 
            or call us at +91-9876543210.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
