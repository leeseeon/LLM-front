import {
    SlidersHorizontal,
    Cpu
} from "lucide-react";

function Header({ onSettings }) {
    return (
        <header className="header">

            <div className="model-info">

                <Cpu size={20} />

                <div>
                    <strong>Qwen3:4B</strong>

                    <span className="model-description">
                        Remote Local LLM
                    </span>
                </div>

            </div>

            <button
                className="icon-button"
                onClick={onSettings}
                aria-label="모델 설정"
            >
                <SlidersHorizontal size={20} />
            </button>

        </header>
    );
}

export default Header;