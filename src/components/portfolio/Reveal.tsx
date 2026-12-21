import type { ElementType, ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

/** Filhos com .reveal-item aparecem ao entrar na tela, em cascata. */
export function Reveal({
  as: Tag = "div",
  className,
  children,
  id,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

/** Estilo inline com o índice da cascata. */
export const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
