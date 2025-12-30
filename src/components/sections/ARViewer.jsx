import { useEffect, useRef, useState } from 'react';
import { X, Camera, Sun, Moon, Zap, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import './ARViewer.css';

const ARViewer = ({ onClose }) => {
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [error, setError] = useState(null);
    const [environment, setEnvironment] = useState('natural'); // natural, sunset, studio

    useEffect(() => {
        let currentStream = null;

        const startCamera = async () => {
            try {
                const constraints = { video: { facingMode: 'user' } };
                const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
                currentStream = mediaStream;
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            } catch (err) {
                console.error("Camera Access Error:", err);
                setError("Unable to access camera. Please allow camera permissions to use Virtual Try-On.");
            }
        };

        startCamera();

        return () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const getFilter = () => {
        switch (environment) {
            case 'sunset': return 'sepia(0.3) saturate(1.5) contrast(1.1)';
            case 'studio': return 'brightness(1.1) contrast(1.2) grayscale(0.2)';
            case 'neon': return 'hue-rotate(320deg) contrast(1.2)';
            default: return 'none';
        }
    };

    return (
        <motion.div
            className="ar-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="ar-modal-content">
                <button className="close-ar-btn" onClick={onClose}>
                    <X color="white" size={32} />
                </button>

                <div className="ar-viewport">
                    {error ? (
                        <div className="ar-error">
                            <Camera size={48} color="white" />
                            <p>{error}</p>
                        </div>
                    ) : (
                        <>
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="ar-video-feed"
                                style={{ filter: getFilter() }}
                            />

                            {/* Static Glasses Overlay - User must align face */}
                            <div className="glasses-overlay-container">
                                <svg width="400" height="150" viewBox="0 0 400 150" className="glasses-svg">
                                    {/* Left Lens */}
                                    <path d="M50,40 Q50,110 120,110 T190,40 L190,40" fill="rgba(0,0,0,0.6)" stroke="#D4AF37" strokeWidth="4" />
                                    {/* Right Lens */}
                                    <path d="M210,40 Q210,110 280,110 T350,40 L350,40" fill="rgba(0,0,0,0.6)" stroke="#D4AF37" strokeWidth="4" />
                                    {/* Bridge */}
                                    <path d="M190,50 Q200,40 210,50" fill="none" stroke="#D4AF37" strokeWidth="4" />
                                    {/* Temples */}
                                    <line x1="50" y1="40" x2="20" y2="40" stroke="#D4AF37" strokeWidth="4" />
                                    <line x1="350" y1="40" x2="380" y2="40" stroke="#D4AF37" strokeWidth="4" />
                                </svg>
                                <div className="ar-guide-text">Align your eyes with the frames</div>
                            </div>
                        </>
                    )}

                    <div className="ar-controls">
                        <div className="env-controls">
                            <button
                                className={`env-btn ${environment === 'natural' ? 'active' : ''}`}
                                onClick={() => setEnvironment('natural')}
                                title="Natural Light"
                            >
                                <Sun size={20} />
                            </button>
                            <button
                                className={`env-btn ${environment === 'sunset' ? 'active' : ''}`}
                                onClick={() => setEnvironment('sunset')}
                                title="Sunset Glow"
                            >
                                <Moon size={20} />
                            </button>
                            <button
                                className={`env-btn ${environment === 'studio' ? 'active' : ''}`}
                                onClick={() => setEnvironment('studio')}
                                title="Studio Lighting"
                            >
                                <Zap size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="ar-footer">
                    <h3>The Aviator Elite</h3>
                    <Button variant="primary">Add to Cart - $450.00</Button>
                </div>
            </div>
        </motion.div>
    );
};

export default ARViewer;
