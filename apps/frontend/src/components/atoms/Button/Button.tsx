import { type ReactNode } from "react";
import styles from "./Button.module.scss"

type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonType = 'regular' | 'light' | 'outline' | 'ghosted';
type ButtonStyle = 'neutral' | 'success' | 'danger' | 'warning' | 'info';

export type ButtonProps = {
    children: ReactNode;
    size: ButtonSize,
    type: ButtonType,
    style: ButtonStyle,
    disabled: boolean
}

export function Button({
    children = '',
    size = 'md',
    type = 'regular',
    style = 'neutral',
    disabled = false
}: ButtonProps) {

    return(
        <button 
            className={`${styles.button} ${styles[size]} ${styles[type]} ${styles[style]}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}