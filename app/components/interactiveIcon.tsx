import { motion } from "motion/react"
import { Maximize2, Minimize2, ArrowRight, ArrowLeft, X, ArrowUpRight, ArrowUp, ArrowDown, ChevronsLeftRightEllipsis, Sun, Moon, Star } from 'lucide-react'

function InteractiveIcon(props :any) {

    const mainColorLight : string = '#010923';
    const mainColorDark : string = '#E6ECFE';

    const smallSize : string = '12';
    const mediumSize : string = '16';

    function selectClass() {
        if (props.inverse === true && props.rounded === true){
            return "rounded-icon-inverse";
        } else if (props.inverse === false && props.rounded === true){
            return "rounded-icon";
        } else if (props.inverse === false && props.rounded === false){
            return "squared-icon";
        } else if (props.inverse === true && props.rounded === false){
            return "squared-icon-inverse";
    }
    }

    return (
        <motion.div
        className={selectClass()}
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
            {props.type === 'Star' && (
                <Star size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'Maximize' && (
                <Maximize2 size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
            {props.type === 'Minimize' && (
                <Minimize2 size={props.small ? smallSize : mediumSize} color={props.theme ? mainColorDark : mainColorLight}/>
            )
            }
        </motion.div>
    )
}

export default InteractiveIcon;