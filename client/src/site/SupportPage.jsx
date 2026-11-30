import React, { useState } from 'react';

import SupportHero from './SupportHero';
import CreateTicket from './CreateTicket';

function SupportPage() {
    const [query, setQuery] = useState("");

    return (
        <div>
            <SupportHero query={query} onSearch={setQuery} />
            <CreateTicket query={query} />
        </div>
    );
}

export default SupportPage;
