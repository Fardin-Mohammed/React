export const top10 = [
    {title: "Mercedes W222", brand:"Mercedes Benz"},
    {title: "Range Rover SV", brand:"Range Rover"},
    {title: "Bentley Continental GT", brand:"Bentley"},
    {title: "Mercedes C63 AMG Coupe", brand:"Mercedes Benz"},
    {title: "Audi RS6 C8", brand:"Audi"},
    {title: "Rolls Royce Spectre", brand:"Rolls Royce"},
    {title: "BMW X7", brand:"BMW"},
    {title: "BMW M5 CS", brand:"BMW"},
    {title: "Aston Martin Vantage", brand:"Aston Martin"},
    {title: "Mercedes Benz V Klasse", brand:"Mercedes Benz"}
];

export function Top10Item({ title, brand, number }) {
    return (
        <li>
            <span>{number}.</span> {brand} {title}
        </li>
    );
}