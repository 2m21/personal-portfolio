import "../globals.css";
import { motion } from "motion/react"
import InteractiveIcon from "./interactiveIcon";

export default function HeaderButton(props: any) {

    return (
        <motion.button
            className='button-header'
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            >
                <p className="make-dark-text-inverse">{props.text}</p>
                <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type={props.icon} small={true}/>
        </motion.button>
    );
}