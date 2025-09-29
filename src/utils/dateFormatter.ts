import * as dateFns from 'date-fns';
import { ptBR } from "date-fns/locale";

export function jsonToDate(rawDate: string): Date {
	const date = dateFns.parseJSON(rawDate)

	return date
}

export function dateToPostString(date: Date): string {
	const formattedDate = dateFns.format(date,"dd 'de' LLLL 'de' yyyy",{locale: ptBR})

	return formattedDate
}