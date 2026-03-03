import "../globals.css";
import { motion } from "motion/react"

export default function TertiaryButton(props: any) {

    return (
        <motion.button
            className={props.inverse ? 'button-tertiary-inverse' : 'button-tertiary'}
            whileTap={{ scale: 0.97 }}
            transition={{duration: 0.1}}
            >
                <p>{props.text}</p>
        </motion.button>
    );
}