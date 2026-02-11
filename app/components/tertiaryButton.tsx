import "../globals.css";
import { motion } from "motion/react"

export default function TertiaryButton(props: any) {

    return (
        <motion.button
            className={props.inverse ? 'button-tertiary-inverse' : 'button-tertiary'}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            >
                <p>{props.text}</p>
        </motion.button>
    );
}