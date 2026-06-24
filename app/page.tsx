import About from "@/components/About";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero
        name="Bonface Maithya"
        role="Fullstack Engineer"
        description="Hi! I'm Bonface, a fullstack software engineer specializing in modern Web Development with a growing focus on modern technologies. I build scalable, production-ready solutions for high-traffic websites to SaaS platforms. With emphasis on clean code, performance, and creative design, I create seamless digital experiences that not only drive sales but also provide exceptional user satisfaction."
      />

      <About
        label="About Me"
        article="As a motivated Junior Developer with a solid background in web development and Currently pursuing a Bachelor's degree in Information Technology, I am passionate about creating sleek and functional digital experiences. Through my academic journey, I've developed a strong grasp of programming languages and frameworks. My hands-on experience includes integrating various APIs such as Paystack, Daraja, and Africa's Talking—and I'm continuously expanding my skill set with new technologies. Feel free to interact with my Projects, code on GitHub, or connect on LinkedIn."
        imageUrl="/images/maithya.jpg"
        imageAlt="Bonface Maithya"
        buttonLabel="Download CV"
        buttonUrl="/resume.pdf"
      />
    </>
  );
}