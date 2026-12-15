const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Yiling Shi. All rights reserved.
        </p>
        <p className="text-muted-foreground text-sm mt-2">
          Postdoctoral Researcher at Shenzhen University of Advanced Technology
        </p>
      </div>
    </footer>
  );
};

export default Footer;
