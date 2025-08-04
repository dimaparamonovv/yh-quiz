import styles from "./HtmlText.module.css";

export interface HtmlTextProps {
  html: string;
  className?: string;
}

export const HtmlText = ({ html, className }: HtmlTextProps) => {
  return (
    <pre className={`${styles.text} ${className}`}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
};
