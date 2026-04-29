import { Droplets, Wind, Wrench, Sparkles, Hammer, Zap, Paintbrush } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const Services = () => {
  const { t } = useTranslation();
  const services = [
    {
      icon: Droplets,
      title: t("services.items.waterTank.title"),
      description: t("services.items.waterTank.description"),
      features: t("services.items.waterTank.features", { returnObjects: true }) as string[],
    },
    {
      icon: Wind,
      title: t("services.items.acMaintenance.title"),
      description: t("services.items.acMaintenance.description"),
      features: t("services.items.acMaintenance.features", { returnObjects: true }) as string[],
    },
    {
      icon: Wrench,
      title: t("services.items.plumbing.title"),
      description: t("services.items.plumbing.description"),
      features: t("services.items.plumbing.features", { returnObjects: true }) as string[],
    },
    {
      icon: Hammer,
      title: t("services.items.handyman.title"),
      description: t("services.items.handyman.description"),
      features: t("services.items.handyman.features", { returnObjects: true }) as string[],
    },
    {
      icon: Zap,
      title: t("services.items.electrical.title"),
      description: t("services.items.electrical.description"),
      features: t("services.items.electrical.features", { returnObjects: true }) as string[],
    },
    {
      icon: Sparkles,
      title: t("services.items.cleaning.title"),
      description: t("services.items.cleaning.description"),
      features: t("services.items.cleaning.features", { returnObjects: true }) as string[],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            {t("services.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 shadow-soft border border-border hover:shadow-medium transition-all duration-300 hover-lift group"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-soft group-hover:shadow-medium transition-all duration-300">
                <service.icon className="h-7 w-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild variant="hero" size="lg">
            <Link to="/services">{t("services.viewAll")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
