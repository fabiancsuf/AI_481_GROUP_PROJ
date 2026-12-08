

type Name = string;
export class Tag
{	

	m_key: Name;
	m_value: string;
	

	constructor(key: Name, value: string)
	{
		this.m_key = key;
		this.m_value = value;
	}
	getKey(): Name
	{
		return this.m_key;
	}

	getValue(): string
	{
		return this.m_value;
	}
}


