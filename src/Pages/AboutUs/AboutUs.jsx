import React, { useState } from "react";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState("story");
  // console.log(activeTab);

  const aboutUsTabs = [
  {
    id: "story",
    label: "Story",
    content: `
      Our story began with a simple observation: ordering food should be easy, fast, and enjoyable, yet many people found the process frustrating and unreliable. Customers struggled with long wait times, confusing menus, inconsistent service, and the challenge of discovering great local restaurants. At the same time, restaurants faced difficulties reaching customers beyond their neighborhoods, managing delivery logistics, and adapting to the growing demand for digital convenience. With this gap between customer expectations and restaurant capabilities, we saw an opportunity to build a platform that connects both sides in a meaningful and efficient way.

      What started as a conversation between a few passionate individuals quickly transformed into a vision for a nationwide delivery platform. In the early days, our operations were modest—just a handful of restaurant partners and a small group of delivery riders who believed in our mission. We focused on three fundamental principles: reliability, transparency, and customer satisfaction. We wanted customers to trust that their food would arrive fresh, restaurants to feel secure partnering with us, and riders to know they were receiving fair opportunities.

      As we grew, technology became our backbone. We developed a seamless ordering system that prioritizes user experience, speed, and accuracy. Real-time tracking, optimized delivery routes, and automated order management helped us scale rapidly while maintaining high service quality. With every update, every new feature, and every partnership, we listened closely to feedback and adapted our platform accordingly.

      Over the years, our story has been shaped not just by technology, but by the people behind it—our team, our partners, our customers, and our riders. Their trust and dedication have allowed us to expand into new cities, reach thousands of users, and deliver millions of meals. But no matter how much we grow, our core purpose remains the same: to make food delivery easy, accessible, and delightful for everyone.

      Today, our story continues with every order placed, every meal delivered, and every new connection formed between customers and restaurants. We are proud of how far we’ve come, but even more excited for the journey ahead.
    `
  },
  {
    id: "mission",
    label: "Mission",
    content: `
      Our mission is to redefine the food delivery experience by creating a platform that brings convenience, reliability, and joy to every order. We aim to simplify the way people enjoy their favorite meals while empowering restaurants and delivery partners through technology, innovation, and meaningful support. At the heart of everything we do is a commitment to improving lives—whether through better access to food, increased opportunities for partners, or more efficient operations for businesses.

      For customers, our mission is to provide a service they can trust. We focus on making ordering effortless, from browsing menus to tracking deliveries in real time. Every interaction is designed to be simple, intuitive, and enjoyable. We know that food is more than just a meal—it’s comfort, celebration, convenience, and connection. That’s why we work tirelessly to maintain accuracy, reduce wait times, and ensure quality with every order.

      For restaurants, our mission extends beyond delivery. We strive to be a partner they can rely on for increasing sales, reaching new audiences, and managing demand efficiently. Whether a small family-owned café or a large food chain, we provide tools, visibility, and data insights that help businesses grow. We believe that supporting local restaurants means supporting the communities they serve.

      For delivery riders, we are committed to fairness, transparency, and opportunity. They are the backbone of our service, and we continuously invest in creating better working experiences—through supportive policies, safety initiatives, efficient routing, and flexible schedules. We aim to ensure riders feel valued and respected.

      Above all, our mission reflects our dedication to innovation. We continuously improve our platform, adopt sustainable practices, and explore new ways to enhance the delivery ecosystem. Our goal is to build a future where food delivery is not only convenient, but also responsible, inclusive, and impactful.
    `
  },
  {
    id: "success",
    label: "Success",
    content: `
      Our success is the result of passion, perseverance, and the trust of thousands of people who believe in our vision. While numbers such as millions of deliveries, thousands of daily users, and hundreds of restaurant partners demonstrate our achievements, they only tell part of the story. True success lies in the relationships we’ve built, the challenges we’ve overcome, and the continuous commitment to creating meaningful value for everyone involved in our ecosystem.

      One of the core pillars of our success is our strong partnership with restaurants. By helping them reach wider audiences, optimize their operations, and grow sustainably, we’ve created a mutually beneficial ecosystem where businesses can flourish. These partnerships have allowed us to bring a diverse range of cuisines to customers—local dishes, trending flavors, premium meals, and hidden gems that might otherwise go unnoticed.

      Another driving force behind our success is the trust and satisfaction of our customers. Every positive review, repeat order, and word-of-mouth recommendation has contributed to our growth. We prioritize customer happiness by ensuring smooth ordering experiences, accurate deliveries, and responsive support. This focus has helped us build a loyal community that continues to grow each day.

      Our delivery partner network has also played a huge role in our success. Their hard work, dedication, and professionalism ensure that each order arrives on time and in good condition. We’ve invested heavily in supporting riders with better tools, safer routes, fair compensation, and ongoing training to help them succeed.

      Technology is another key factor in our success story. Our platform’s ability to handle large order volumes, dynamic routing, real-time analytics, and growing user demand has enabled us to scale rapidly without compromising quality. We continuously upgrade our systems to stay ahead of industry trends and maintain high standards.

      Ultimately, our success is a shared achievement—built by customers, restaurants, riders, and our team. While we celebrate these milestones, we continue striving to deliver even better service and create an even bigger impact.
    `
  },
  {
    id: "team-others",
    label: "Team & Others",
    content: `
      Our team is the backbone of our entire platform—a diverse, talented, and passionate group of individuals who work together toward one shared purpose: improving the food delivery experience for everyone. From software engineers and designers to customer care specialists, business strategists, and logistics coordinators, each member plays a vital role in shaping the service we offer. We believe in collaboration, creativity, and continuous learning, which is why we maintain an open, supportive environment where everyone’s voice matters.

      Our internal culture encourages innovation. Team members are empowered to experiment with new ideas, solve problems in smarter ways, and constantly refine the user experience. This commitment to growth helps us stay adaptable in a rapidly evolving industry. Whether improving delivery speed, enhancing app features, or streamlining restaurant operations, our team consistently pushes boundaries to deliver meaningful improvements.

      Beyond our employees, we recognize the importance of our extended family: delivery riders and restaurant partners. Delivery riders are the heroes on the ground. They brave weather, traffic, and time constraints to bring meals to customers. We support them through fair compensation, flexible schedules, route optimization tools, and safety initiatives that ensure they feel valued and protected.

      Restaurants are another essential part of our ecosystem. We collaborate closely with them to enhance visibility, streamline order management, and drive growth. By offering insights, marketing support, and technological tools, we help businesses thrive in the competitive digital landscape.

      Our commitment extends to the community as well. We participate in charitable activities, sustainability programs, and efforts to reduce environmental impact, such as promoting eco-friendly packaging and smarter delivery practices. We believe that true progress comes from giving back, supporting local communities, and building relationships that go beyond business.

      Together—our team, our partners, our riders, and our customers—we form a connected network that drives our mission forward. This unity and shared purpose shape everything we do, making our platform stronger, more responsible, and more impactful every day.
    `
  }
];


  return (
    <div>
      <div className="p-20">
        <h2 className="text-5xl font-extrabold text-left">About Us</h2>
        <p className="text-info text-left my-3">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal <br />
          packages to business shipments — we deliver on time, every time.
        </p>
      </div>
      <div className="flex gap-4">
        {aboutUsTabs.map((tab) => (
          <button
            onClick={() => setActiveTab(tab.id)}
            className={`text-xl font-bold ${
              tab.id === activeTab && "underline text-orange-700"
            }`}
            key={tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-16">
        <p>{aboutUsTabs.find((tab) => tab.id === activeTab)?.content}</p>
      </div>
    </div>
  );
};

export default AboutUs;
