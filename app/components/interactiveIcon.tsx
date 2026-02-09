import { motion } from "motion/react"
import { ArrowRight, ArrowLeft, X, ArrowUpRight, ArrowUp, ArrowDown, ChevronsLeftRightEllipsis, Sun, Moon } from 'lucide-react'

function InteractiveIcon(props :any) {

    const mainColorLight : string = '#010923';
    const mainColorDark : string = '#E6ECFE';

    const smallSize : string = '12';
    const mediumSize : string = '16';


    return (
        <motion.div
        className={props.inverse === false ? "squared-icon" : "squared-icon-inverse"}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        >
            {props.type === 'ArrowRight' && (
                <ArrowRight size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'X' && (
                <X size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'ArrowLeft' && (
                <ArrowLeft size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'ArrowUpRight' && (
                <ArrowUpRight size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'ArrowUp' && (
                <ArrowUp size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'ArrowDown' && (
                <ArrowDown size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'Code' && (
                <ChevronsLeftRightEllipsis size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'Sun' && (
                <Sun size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'Moon' && (
                <Moon size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
        </motion.div>
    )
}

export default InteractiveIcon;