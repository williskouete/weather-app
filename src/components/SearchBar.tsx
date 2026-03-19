import * as React from "react";

type Props = {
    search: string;
    suggestions: {name: string, country: string, lat: number, lon: number}[];
    onInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onSearch: () => void;
    onSelectCity: (lat: number, lon: number, name: string, country: string) => void;
}

const SearchBar = ({search, suggestions, onInputChange, onSearch, onSelectCity}: Props) => {
    return (
        <div className={"flex mt-10 md:mt-4"}>
            <div className={"relative"}>
                <input
                    onChange={onInputChange}
                    onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                    value={search}
                    type="text"
                    className={"px-2 py-2 rounded-l-md border-2 border-white bg-white outline-none"}
                    placeholder={"Enter search here"}
                />
                {suggestions.length > 0 && (
                    <div className={"absolute w-full bg-white rounded-md shadow-lg z-10 mt-1 overflow-hidden"}>
                        {suggestions.map((suggestion, index) => (
                            <div
                                key={index}
                                onClick={() => onSelectCity(suggestion.lat, suggestion.lon, suggestion.name, suggestion.country)}
                                className={"p-2 text-left text-sm cursor-pointer hover:bg-zinc-700 hover:text-white"}
                            >
                                {suggestion.name}, {suggestion.country}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <button
                onClick={onSearch}
                className={"rounded-r-md border-2 h-[44px] border-zinc-100 hover:border-zinc-500 hover:text-zinc-100 px-2 py-1 cursor-pointer"}
            >
                Search
            </button>
        </div>
    )
}

export default SearchBar;