const ContactSection = () => {
  return (
    <section id="contact" className="py-16 px-4 bg-muted/30">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Get In Touch
        </h2>
        <p className="text-muted-foreground font-body text-lg mb-8">
          Have questions? We'd love to hear from you. Send us a message and we'll respond.
        </p>
        <div className="space-y-4">
          <p className="text-foreground">
            <span className="font-semibold">Email:</span> support@greennest.com
          </p>
          <p className="text-foreground">
            <span className="font-semibold">Phone:</span> +91 98765 43210
          </p>
          <p className="text-foreground">
            <span className="font-semibold">Address:</span> 123 Farm Road, Green City, India
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
