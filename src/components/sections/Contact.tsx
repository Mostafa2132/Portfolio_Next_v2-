"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { Canvas } from "@react-three/fiber";
import { Sparkles, Stars, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

function FantasyBackground() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#7C3AED" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#00F5FF" />
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={1} fade speed={1} />
      <Sparkles count={200} scale={20} size={4} speed={0.4} opacity={0.3} color="#00F5FF" />
      <Sparkles count={200} scale={20} size={4} speed={0.4} opacity={0.3} color="#FF0080" />
      
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[2, 64, 64]} position={[6, 0, -8]}>
          <MeshDistortMaterial
            color="#1E0A3C"
            emissive="#7C3AED"
            emissiveIntensity={0.5}
            distort={0.4}
            speed={2}
            roughness={0.2}
          />
        </Sphere>
      </Float>
      <Float speed={3} rotationIntensity={1.5} floatIntensity={2.5}>
        <Sphere args={[1.5, 64, 64]} position={[-7, 2, -10]}>
          <MeshDistortMaterial
            color="#051C2C"
            emissive="#00F5FF"
            emissiveIntensity={0.6}
            distort={0.5}
            speed={3}
            roughness={0.1}
          />
        </Sphere>
      </Float>
    </>
  );
}

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        toast.error("EmailJS credentials are missing! Add them to your .env file.");
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          reply_to: data.email,
          subject: data.subject,
          message: data.message,
        },
        publicKey
      );
      toast.success("Message sent successfully! ✨");
      reset();
    } catch (error: any) {
      console.error("EmailJS Error:", error);
      toast.error(`Failed to send: ${error?.text || error?.message || "Please check your EmailJS configuration."}`);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 bg-background relative overflow-hidden">
      <ToastContainer position="bottom-right" theme="dark" />
      
      {/* Fantasy 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <FantasyBackground />
        </Canvas>
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10">
        <div className="mb-10 md:mb-16 text-center">
          <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
            Get in touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
            Contact Me
          </h2>
          <p className="text-muted font-sans mt-2 text-sm md:text-base max-w-md mx-auto">
            Have a project in mind or want to talk about opportunities? Drop a message below.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 md:space-y-6 bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-12 backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Name</label>
              <input
                type="text"
                {...register("name")}
                className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder-white/20 outline-none transition-colors"
                placeholder="Mostafa Ebrahem"
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Email</label>
              <input
                type="email"
                {...register("email")}
                className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder-white/20 outline-none transition-colors"
                placeholder="contact@mostafa.dev"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Subject</label>
            <input
              type="text"
              {...register("subject")}
              className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder-white/20 outline-none transition-colors"
              placeholder="Collaboration Opportunity"
            />
            {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Message</label>
            <textarea
              {...register("message")}
              rows={6}
              className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder-white/20 outline-none transition-colors resize-none"
              placeholder="Tell me about your project..."
            />
            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/95 text-background font-semibold py-4 rounded-xl transition-colors disabled:opacity-50"
            data-cursor-text="SUBMIT"
          >
            {isSubmitting ? "Sending message..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
