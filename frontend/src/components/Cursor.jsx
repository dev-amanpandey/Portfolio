import { useEffect, useRef } from 'react';
import './cursor.css';

const BIG = "h1, h2, h3, [data-cursor='grow']";
const SMALL = "a, button, [data-cursor='link']";

export default function Cursor() {
  const dot = useRef(null);
  const blob = useRef(null);

  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, dx = x, dy = y, bx = x, by = y, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; document.body.classList.add('cursor-ready'); };
    const leave = () => document.body.classList.remove('cursor-ready');
    const over = (e) => {
      const big = e.target.closest(BIG);
      const small = !big && e.target.closest(SMALL);
      blob.current?.classList.toggle('grow', !!big);
      blob.current?.classList.toggle('grow-sm', !!small);
      dot.current?.classList.toggle('hide', !!big || !!small);
    };
    const loop = () => {
      dx += (x - dx) * .35; dy += (y - dy) * .35; bx += (x - bx) * .14; by += (y - by) * .14;
      if (dot.current) dot.current.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      if (blob.current) blob.current.style.transform = `translate3d(${bx}px,${by}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('mousemove', move); addEventListener('mouseover', over); document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener('mousemove', move); removeEventListener('mouseover', over); document.removeEventListener('mouseleave', leave); document.body.classList.remove('cursor-ready'); cancelAnimationFrame(raf); };
  }, []);
  return <><div ref={blob} className="cursor-blob" aria-hidden="true" /><div ref={dot} className="cursor-dot" aria-hidden="true" /></>;
}
