import { Card } from "@/components/ui/card";
import { Monitor, Smartphone, Tablet, Tv, Laptop, Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./AnimatedSection";
import smartTvImage from "@assets/generated_images/smart_tv_device_icon.png";
import mobileImage from "@assets/generated_images/mobile_devices_streaming.png";
import fireStickImage from "@assets/generated_images/fire_stick_device.png";
import pcImage from "@assets/generated_images/pc_streaming_device.png";
import iptvSmartersImage from "@assets/generated_images/iptv_smarters_pro_interface_icon.png";
import magFormulerImage from "@assets/generated_images/mag_formuler_box_device_icon.png";

const devices = [
  {
    name: "Smart TV",
    description: "Samsung, LG, Sony, etc.",
    icon: Tv,
    image: smartTvImage,
  },
  {
    name: "Android / iOS",
    description: "Smartphones & Tablettes",
    icon: Smartphone,
    image: mobileImage,
  },
  {
    name: "Fire Stick",
    description: "Amazon Fire TV",
    icon: Gamepad2,
    image: fireStickImage,
  },
  {
    name: "PC / Mac",
    description: "Windows & macOS",
    icon: Laptop,
    image: pcImage,
  },
  {
    name: "IPTV Smarters Pro",
    description: "Application recommandée",
    icon: Monitor,
    image: iptvSmartersImage,
  },
  {
    name: "MAG / Formuler",
    description: "Box Android TV",
    icon: Tablet,
    image: magFormulerImage,
  },
];

export default function DeviceCompatibility() {
  return (
    <section className="py-16 md:py-24 bg-card" data-testid="section-devices">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Compatibilité
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Compatible Avec Tous Vos Appareils
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Accédez instantanément à plus de 22 000 chaînes, films et séries 
              en qualité HD & 8K sur tous vos appareils.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {devices.map((device, index) => (
            <StaggerItem key={device.name}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card
                  className="p-4 md:p-5 text-center hover:border-primary/30 transition-all duration-300 h-full"
                  data-testid={`card-device-${index}`}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-xl bg-primary/5 flex items-center justify-center overflow-hidden border border-primary/10"
                  >
                    {device.image ? (
                      <img
                        src={device.image}
                        alt={device.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <device.icon className="w-8 h-8 text-primary" />
                    )}
                  </motion.div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{device.name}</h3>
                  <p className="text-xs text-muted-foreground">{device.description}</p>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
