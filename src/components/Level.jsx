import Circle from "./Circle"

export default function Level({level, balls, number}) {

    function generateCircles() {
        return Array.from({ length: balls }, (_, i) => (
            <Circle key={i} />
        ));
    }
    return (
        <tr className="level-item">
            <td>{level}</td>
            <td className="balls">
                {generateCircles()}
            </td>
            <td>{number}</td>
        </tr>
    )
}