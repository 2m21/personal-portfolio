import { motion, useScroll, useTransform, MotionValue } from "motion/react"
import { useRef } from 'react'


//Images to display: change this part
const images : string[] = [
    'parallax-arangino.jpg',
    'parallax-cds-1.jpg',
    'parallax-cds-2.jpg',
    'parallax-fraschini-1.jpg',
    'parallax-fraschini-2.jpg',
    'parallax-fraschini-3.jpg',
    'parallax-naturally-1.jpg',
    'parallax-ricchia.jpg',
    'parallax-superlinda.jpg'
];

interface ColumnProps {
    images: string[];
    y?: MotionValue<number>;
}

const Column = ({ images, y }: ColumnProps) => {
    return (
        <motion.div style={{ y }} className='parallax-column'>
            {
                images.map((src, index) => {
                    return <div className='parallax-img-container' key={index}>
                        <img className='parallax-img' src={src} alt='image'/>
                    </div>
                })
            }
        </motion.div>
    );
};

function ParallaxGallery() {

    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 1200]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 600]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 1100]);

    return(
        <main>
            <div ref={container} className='parallax-gallery'>
                <Column images={[images[0], images[3], images[8]]} y={y1}/>
                <Column images={[images[4], images[6], images[8]]} y={y2}/>
                <Column images={[images[1], images[5], images[6]]} y={y3}/>
                <Column images={[images[2], images[7], images[6]]} y={y4}/>
            </div>
        </main>
    )
}

export default ParallaxGallery;