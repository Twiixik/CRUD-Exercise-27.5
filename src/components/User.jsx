import { useEffect } from "react";
import { useAnimate, useInView } from "motion/react";

export default function User({ user }) {
  const [ref, animate] = useAnimate();
  const isInView = useInView(ref);

useEffect(() => {
  if (isInView) {
    animate(ref.current, { opacity: [0, 1], rotate: [-10, 0], scale: [0.8, 1] }, { duration: 0.5 });
  }
}, [isInView]);

  return (
    <article ref={ref} className="user-card" style={{ opacity: 0.5 }}>
      <img src={user.image || "https://placehold.co/600x400?text=Error+loading+image"} alt={user.name} />
      <h2>{user.name}</h2>
      <p className="title">{user.title}</p>
      <p>
        <a href={`mailto:${user.mail}`}>{user.mail}</a>
      </p>
    </article>
  );
}