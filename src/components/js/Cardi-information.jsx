
export default function Card({ data, color, icon, setShowpop }) {
    const colors = ['firstColor', 'secondColor', 'therdColor']
    const icons = [<i className="fa-regular fa-star"></i>, <i className="fa-solid fa-download"></i>, <i className="fa-regular fa-copy"></i>]
    return (
        <div onClick={() => setShowpop({
            show: true,
            index: color
        })} className={"Card " + (colors[color])}>
            <div className="iconCard">
                {icons[icon]}
            </div>
            <p className="numberCard">{data.number}</p>
            <p className="descriptionCard">{data.description}</p>
            <div className="chareCard">
                <i className="fa-solid fa-arrow-up"></i>
            </div>
        </div>
    )
}

