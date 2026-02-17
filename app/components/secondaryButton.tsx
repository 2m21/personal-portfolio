import "../globals.css";
import { motion } from "motion/react"
import InteractiveIcon from "./interactiveIcon";

export default function SecondaryButton(props: any) {

    return (
        <motion.button
            className='button-secondary'
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            >
                {props.inverse && (
                    <InteractiveIcon inverse={true} rounded={false} theme={props.theme} type={props.icon} small={true}/>
                )}
                <p className="make-dark-text">{props.text}</p>
                {!props.inverse && (
                    <InteractiveIcon inverse={true} rounded={false} theme={props.theme} type={props.icon} small={true}/>
                )}
        </motion.button>
    );
}