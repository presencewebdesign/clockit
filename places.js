// Made by tools/make-places.html from GeoNames data (CC BY 4.0). Cities are in order of population.
const countries = [
  { code: 'AD', name: 'Andorra' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'AF', name: 'Afghanistan' },
  { code: 'AG', name: 'Antigua and Barbuda' },
  { code: 'AI', name: 'Anguilla' },
  { code: 'AL', name: 'Albania' },
  { code: 'AM', name: 'Armenia' },
  { code: 'AO', name: 'Angola' },
  { code: 'AQ', name: 'Antarctica' },
  { code: 'AR', name: 'Argentina' },
  { code: 'AS', name: 'American Samoa' },
  { code: 'AT', name: 'Austria' },
  { code: 'AU', name: 'Australia' },
  { code: 'AW', name: 'Aruba' },
  { code: 'AX', name: 'Aland Islands' },
  { code: 'AZ', name: 'Azerbaijan' },
  { code: 'BA', name: 'Bosnia and Herzegovina' },
  { code: 'BB', name: 'Barbados' },
  { code: 'BD', name: 'Bangladesh' },
  { code: 'BE', name: 'Belgium' },
  { code: 'BF', name: 'Burkina Faso' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'BH', name: 'Bahrain' },
  { code: 'BI', name: 'Burundi' },
  { code: 'BJ', name: 'Benin' },
  { code: 'BL', name: 'Saint Barthelemy' },
  { code: 'BM', name: 'Bermuda' },
  { code: 'BN', name: 'Brunei' },
  { code: 'BO', name: 'Bolivia' },
  { code: 'BQ', name: 'Bonaire, Saint Eustatius and Saba ' },
  { code: 'BR', name: 'Brazil' },
  { code: 'BS', name: 'Bahamas' },
  { code: 'BT', name: 'Bhutan' },
  { code: 'BW', name: 'Botswana' },
  { code: 'BY', name: 'Belarus' },
  { code: 'BZ', name: 'Belize' },
  { code: 'CA', name: 'Canada' },
  { code: 'CC', name: 'Cocos Islands' },
  { code: 'CD', name: 'Democratic Republic of the Congo' },
  { code: 'CF', name: 'Central African Republic' },
  { code: 'CG', name: 'Republic of the Congo' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'CI', name: 'Ivory Coast' },
  { code: 'CK', name: 'Cook Islands' },
  { code: 'CL', name: 'Chile' },
  { code: 'CM', name: 'Cameroon' },
  { code: 'CN', name: 'China' },
  { code: 'CO', name: 'Colombia' },
  { code: 'CR', name: 'Costa Rica' },
  { code: 'CU', name: 'Cuba' },
  { code: 'CV', name: 'Cabo Verde' },
  { code: 'CW', name: 'Curacao' },
  { code: 'CX', name: 'Christmas Island' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czechia' },
  { code: 'DE', name: 'Germany' },
  { code: 'DJ', name: 'Djibouti' },
  { code: 'DK', name: 'Denmark' },
  { code: 'DM', name: 'Dominica' },
  { code: 'DO', name: 'Dominican Republic' },
  { code: 'DZ', name: 'Algeria' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'EE', name: 'Estonia' },
  { code: 'EG', name: 'Egypt' },
  { code: 'EH', name: 'Western Sahara' },
  { code: 'ER', name: 'Eritrea' },
  { code: 'ES', name: 'Spain' },
  { code: 'ET', name: 'Ethiopia' },
  { code: 'FI', name: 'Finland' },
  { code: 'FJ', name: 'Fiji' },
  { code: 'FK', name: 'Falkland Islands' },
  { code: 'FM', name: 'Micronesia' },
  { code: 'FO', name: 'Faroe Islands' },
  { code: 'FR', name: 'France' },
  { code: 'GA', name: 'Gabon' },
  { code: 'GB', name: 'United Kingdom', terms: ['UK', 'U.K.', 'United Kingdom', 'Britain', 'Great Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland'] },
  { code: 'GD', name: 'Grenada' },
  { code: 'GE', name: 'Georgia' },
  { code: 'GF', name: 'French Guiana' },
  { code: 'GG', name: 'Guernsey' },
  { code: 'GH', name: 'Ghana' },
  { code: 'GI', name: 'Gibraltar' },
  { code: 'GL', name: 'Greenland' },
  { code: 'GM', name: 'Gambia' },
  { code: 'GN', name: 'Guinea' },
  { code: 'GP', name: 'Guadeloupe' },
  { code: 'GQ', name: 'Equatorial Guinea' },
  { code: 'GR', name: 'Greece' },
  { code: 'GS', name: 'South Georgia and the South Sandwich Islands' },
  { code: 'GT', name: 'Guatemala' },
  { code: 'GU', name: 'Guam' },
  { code: 'GW', name: 'Guinea-Bissau' },
  { code: 'GY', name: 'Guyana' },
  { code: 'HK', name: 'Hong Kong' },
  { code: 'HN', name: 'Honduras' },
  { code: 'HR', name: 'Croatia' },
  { code: 'HT', name: 'Haiti' },
  { code: 'HU', name: 'Hungary' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'IE', name: 'Ireland' },
  { code: 'IL', name: 'Israel' },
  { code: 'IM', name: 'Isle of Man' },
  { code: 'IN', name: 'India' },
  { code: 'IO', name: 'British Indian Ocean Territory' },
  { code: 'IQ', name: 'Iraq' },
  { code: 'IR', name: 'Iran' },
  { code: 'IS', name: 'Iceland' },
  { code: 'IT', name: 'Italy' },
  { code: 'JE', name: 'Jersey' },
  { code: 'JM', name: 'Jamaica' },
  { code: 'JO', name: 'Jordan' },
  { code: 'JP', name: 'Japan' },
  { code: 'KE', name: 'Kenya' },
  { code: 'KG', name: 'Kyrgyzstan' },
  { code: 'KH', name: 'Cambodia' },
  { code: 'KI', name: 'Kiribati' },
  { code: 'KM', name: 'Comoros' },
  { code: 'KN', name: 'Saint Kitts and Nevis' },
  { code: 'KP', name: 'North Korea' },
  { code: 'KR', name: 'South Korea' },
  { code: 'XK', name: 'Kosovo' },
  { code: 'KW', name: 'Kuwait' },
  { code: 'KY', name: 'Cayman Islands' },
  { code: 'KZ', name: 'Kazakhstan' },
  { code: 'LA', name: 'Laos' },
  { code: 'LB', name: 'Lebanon' },
  { code: 'LC', name: 'Saint Lucia' },
  { code: 'LI', name: 'Liechtenstein' },
  { code: 'LK', name: 'Sri Lanka' },
  { code: 'LR', name: 'Liberia' },
  { code: 'LS', name: 'Lesotho' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'LV', name: 'Latvia' },
  { code: 'LY', name: 'Libya' },
  { code: 'MA', name: 'Morocco' },
  { code: 'MC', name: 'Monaco' },
  { code: 'MD', name: 'Moldova' },
  { code: 'ME', name: 'Montenegro' },
  { code: 'MF', name: 'Saint Martin' },
  { code: 'MG', name: 'Madagascar' },
  { code: 'MH', name: 'Marshall Islands' },
  { code: 'MK', name: 'North Macedonia' },
  { code: 'ML', name: 'Mali' },
  { code: 'MM', name: 'Myanmar' },
  { code: 'MN', name: 'Mongolia' },
  { code: 'MO', name: 'Macao' },
  { code: 'MP', name: 'Northern Mariana Islands' },
  { code: 'MQ', name: 'Martinique' },
  { code: 'MR', name: 'Mauritania' },
  { code: 'MS', name: 'Montserrat' },
  { code: 'MT', name: 'Malta' },
  { code: 'MU', name: 'Mauritius' },
  { code: 'MV', name: 'Maldives' },
  { code: 'MW', name: 'Malawi' },
  { code: 'MX', name: 'Mexico' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'MZ', name: 'Mozambique' },
  { code: 'NA', name: 'Namibia' },
  { code: 'NC', name: 'New Caledonia' },
  { code: 'NE', name: 'Niger' },
  { code: 'NF', name: 'Norfolk Island' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'NI', name: 'Nicaragua' },
  { code: 'NL', name: 'The Netherlands' },
  { code: 'NO', name: 'Norway' },
  { code: 'NP', name: 'Nepal' },
  { code: 'NR', name: 'Nauru' },
  { code: 'NU', name: 'Niue' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'OM', name: 'Oman' },
  { code: 'PA', name: 'Panama' },
  { code: 'PE', name: 'Peru' },
  { code: 'PF', name: 'French Polynesia' },
  { code: 'PG', name: 'Papua New Guinea' },
  { code: 'PH', name: 'Philippines' },
  { code: 'PK', name: 'Pakistan' },
  { code: 'PL', name: 'Poland' },
  { code: 'PM', name: 'Saint Pierre and Miquelon' },
  { code: 'PN', name: 'Pitcairn' },
  { code: 'PR', name: 'Puerto Rico' },
  { code: 'PS', name: 'Palestinian Territory' },
  { code: 'PT', name: 'Portugal' },
  { code: 'PW', name: 'Palau' },
  { code: 'PY', name: 'Paraguay' },
  { code: 'QA', name: 'Qatar' },
  { code: 'RE', name: 'Reunion' },
  { code: 'RO', name: 'Romania' },
  { code: 'RS', name: 'Serbia' },
  { code: 'RU', name: 'Russia' },
  { code: 'RW', name: 'Rwanda' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'SB', name: 'Solomon Islands' },
  { code: 'SC', name: 'Seychelles' },
  { code: 'SD', name: 'Sudan' },
  { code: 'SS', name: 'South Sudan' },
  { code: 'SE', name: 'Sweden' },
  { code: 'SG', name: 'Singapore' },
  { code: 'SH', name: 'Saint Helena' },
  { code: 'SI', name: 'Slovenia' },
  { code: 'SJ', name: 'Svalbard and Jan Mayen' },
  { code: 'SK', name: 'Slovakia' },
  { code: 'SL', name: 'Sierra Leone' },
  { code: 'SM', name: 'San Marino' },
  { code: 'SN', name: 'Senegal' },
  { code: 'SO', name: 'Somalia' },
  { code: 'SR', name: 'Suriname' },
  { code: 'ST', name: 'Sao Tome and Principe' },
  { code: 'SV', name: 'El Salvador' },
  { code: 'SX', name: 'Sint Maarten' },
  { code: 'SY', name: 'Syria' },
  { code: 'SZ', name: 'Eswatini' },
  { code: 'TC', name: 'Turks and Caicos Islands' },
  { code: 'TD', name: 'Chad' },
  { code: 'TF', name: 'French Southern Territories' },
  { code: 'TG', name: 'Togo' },
  { code: 'TH', name: 'Thailand' },
  { code: 'TJ', name: 'Tajikistan' },
  { code: 'TK', name: 'Tokelau' },
  { code: 'TL', name: 'Timor Leste' },
  { code: 'TM', name: 'Turkmenistan' },
  { code: 'TN', name: 'Tunisia' },
  { code: 'TO', name: 'Tonga' },
  { code: 'TR', name: 'Turkey' },
  { code: 'TT', name: 'Trinidad and Tobago' },
  { code: 'TV', name: 'Tuvalu' },
  { code: 'TW', name: 'Taiwan' },
  { code: 'TZ', name: 'Tanzania' },
  { code: 'UA', name: 'Ukraine' },
  { code: 'UG', name: 'Uganda' },
  { code: 'UM', name: 'United States Minor Outlying Islands' },
  { code: 'US', name: 'United States' },
  { code: 'UY', name: 'Uruguay' },
  { code: 'UZ', name: 'Uzbekistan' },
  { code: 'VA', name: 'Vatican' },
  { code: 'VC', name: 'Saint Vincent and the Grenadines' },
  { code: 'VE', name: 'Venezuela' },
  { code: 'VG', name: 'British Virgin Islands' },
  { code: 'VI', name: 'U.S. Virgin Islands' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'VU', name: 'Vanuatu' },
  { code: 'WF', name: 'Wallis and Futuna' },
  { code: 'WS', name: 'Samoa' },
  { code: 'YE', name: 'Yemen' },
  { code: 'YT', name: 'Mayotte' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'ZM', name: 'Zambia' },
  { code: 'ZW', name: 'Zimbabwe' }
];

const timeZones = ['Asia/Shanghai', 'Africa/Kinshasa', 'Europe/Istanbul', 'Africa/Lagos', 'Asia/Ho_Chi_Minh', 'Asia/Karachi', 'Asia/Kolkata', 'America/Sao_Paulo', 'America/Mexico_City', 'Europe/Moscow', 'Asia/Dhaka', 'Asia/Seoul', 'Asia/Tokyo', 'Africa/Cairo', 'Africa/Johannesburg', 'Europe/London', 'America/New_York', 'Asia/Jakarta', 'Asia/Bangkok', 'Asia/Taipei', 'America/Lima', 'America/Bogota', 'Asia/Hong_Kong', 'Asia/Baghdad', 'Asia/Tehran', 'Africa/Abidjan', 'Australia/Sydney', 'Asia/Singapore', 'Australia/Melbourne', 'Africa/Dar_es_Salaam', 'America/Santiago', 'Asia/Riyadh', 'Asia/Yangon', 'Asia/Kabul', 'Africa/Nairobi', 'Africa/Bamako', 'Asia/Urumqi', 'Africa/Addis_Ababa', 'America/Los_Angeles', 'Asia/Dubai', 'Africa/Casablanca', 'Europe/Berlin', 'Europe/Madrid', 'Asia/Pyongyang', 'Asia/Manila', 'America/Caracas', 'Europe/Kyiv', 'America/Argentina/Buenos_Aires', 'America/Toronto', 'America/Guayaquil', 'Australia/Brisbane', 'Africa/Luanda', 'America/Bahia', 'America/Chicago', 'Africa/Dakar', 'Africa/Mogadishu', 'Africa/Accra', 'Africa/Ouagadougou', 'America/Fortaleza', 'Australia/Perth', 'Africa/Algiers', 'Asia/Baku', 'Europe/Rome', 'Africa/Lubumbashi', 'America/Manaus', 'Africa/Lusaka', 'America/Santo_Domingo', 'Africa/Lome', 'America/Havana', 'Europe/Paris', 'America/Argentina/Cordoba', 'Asia/Damascus', 'America/La_Paz', 'Africa/Brazzaville', 'Asia/Tashkent', 'Asia/Almaty', 'Africa/Khartoum', 'Asia/Aden', 'Africa/Conakry', 'America/Tijuana', 'Asia/Beirut', 'Europe/Bucharest', 'Europe/Minsk', 'Europe/Budapest', 'Europe/Warsaw', 'Europe/Vienna', 'Africa/Kampala', 'America/Recife', 'America/Phoenix', 'Asia/Novosibirsk', 'Asia/Phnom_Penh', 'Pacific/Auckland', 'Africa/Harare', 'Africa/Monrovia', 'Europe/Stockholm', 'America/Ciudad_Juarez', 'America/Belem', 'Asia/Yekaterinburg', 'America/Asuncion', 'Asia/Makassar', 'Australia/Adelaide', 'Asia/Kuala_Lumpur', 'Asia/Kathmandu', 'Africa/Ndjamena', 'Indian/Antananarivo', 'Africa/Douala', 'Asia/Tbilisi', 'Africa/Niamey', 'America/Edmonton', 'Africa/Tripoli', 'Asia/Amman', 'Europe/Belgrade', 'America/Montevideo', 'Africa/Maputo', 'America/Port-au-Prince', 'America/Merida', 'Africa/Nouakchott', 'Asia/Omsk', 'Europe/Prague', 'Europe/Samara', 'Europe/Copenhagen', 'Europe/Sofia', 'Asia/Yerevan', 'America/Monterrey', 'Africa/Kigali', 'Africa/Blantyre', 'Asia/Krasnoyarsk', 'Europe/Oslo', 'America/Maceio', 'Asia/Ashgabat', 'Europe/Dublin', 'Europe/Brussels', 'Europe/Volgograd', 'America/Guatemala', 'America/Managua', 'Asia/Jerusalem', 'America/Jamaica', 'America/Chihuahua', 'America/Campo_Grande', 'Asia/Bishkek', 'America/Cancun', 'America/Indiana/Indianapolis', 'Europe/Amsterdam', 'America/Tegucigalpa', 'Africa/Libreville', 'Europe/Saratov', 'Asia/Ulaanbaatar', 'Asia/Vientiane', 'Africa/Bangui', 'America/Hermosillo', 'America/Mazatlan', 'Africa/Freetown', 'Asia/Muscat', 'Africa/Bujumbura', 'America/Winnipeg', 'Europe/Riga', 'America/Denver', 'Europe/Sarajevo', 'Africa/Tunis', 'Asia/Pontianak', 'Asia/Dushanbe', 'Africa/Porto-Novo', 'Europe/Athens', 'Europe/Zagreb', 'America/Vancouver', 'Europe/Helsinki', 'Asia/Macau', 'Asia/Colombo', 'America/Detroit', 'Asia/Kuwait', 'Europe/Chisinau', 'Asia/Barnaul', 'Europe/Ulyanovsk', 'Africa/Djibouti', 'America/Kentucky/Louisville', 'Asia/Irkutsk', 'Asia/Vladivostok', 'America/Cuiaba', 'Asia/Samarkand', 'America/Matamoros', 'Asia/Tomsk', 'Africa/Asmara', 'Asia/Novokuznetsk', 'America/Porto_Velho', 'America/Argentina/Tucuman', 'Europe/Simferopol', 'Europe/Vilnius', 'Europe/Astrakhan', 'America/El_Salvador', 'America/Argentina/Salta', 'Europe/Lisbon', 'Europe/Kirov', 'Asia/Aqtobe', 'Asia/Kuching', 'Europe/Kaliningrad', 'Europe/Skopje', 'America/Halifax', 'Africa/Juba', 'Africa/Bissau', 'Europe/Bratislava', 'America/Boa_Vista', 'America/Rio_Branco', 'Europe/Tirane', 'America/Puerto_Rico', 'Europe/Zurich', 'Asia/Jayapura', 'Asia/Gaza', 'America/Panama', 'Europe/Tallinn', 'Africa/Windhoek', 'Atlantic/Canary', 'America/Santarem', 'Africa/Maseru', 'Asia/Qyzylorda', 'Pacific/Honolulu', 'Asia/Chita', 'Asia/Qatar', 'Africa/Banjul', 'America/Costa_Rica', 'Asia/Oral', 'America/Araguaina', 'Asia/Atyrau', 'America/Anchorage', 'Pacific/Port_Moresby', 'Europe/Ljubljana', 'America/Regina', 'America/Argentina/Jujuy', 'Australia/Hobart', 'Africa/Gaborone', 'Europe/Podgorica', 'America/Boise', 'Asia/Yakutsk', 'America/Guyana', 'America/Nassau', 'America/Paramaribo', 'Asia/Qostanay', 'Asia/Nicosia', 'Asia/Sakhalin', 'Africa/El_Aaiun', 'Asia/Kamchatka', 'America/Argentina/La_Rioja', 'Asia/Bahrain', 'Africa/Malabo', 'America/Argentina/San_Luis', 'Asia/Hebron', 'America/Argentina/Catamarca', 'Indian/Mauritius', 'Indian/Reunion', 'Asia/Dili', 'Asia/Aqtau', 'Australia/Darwin', 'Atlantic/Cape_Verde', 'America/Argentina/San_Juan', 'America/Curacao', 'Atlantic/Reykjavik', 'America/Argentina/Mendoza', 'America/Punta_Arenas', 'Africa/Mbabane', 'America/St_Johns', 'America/Glace_Bay', 'Atlantic/Madeira', 'Indian/Maldives', 'Asia/Thimphu', 'America/Barbados', 'America/Argentina/Rio_Gallegos', 'Pacific/Noumea', 'Asia/Magadan', 'Pacific/Fiji', 'America/Martinique', 'America/Moncton', 'Africa/Ceuta', 'Europe/Luxembourg', 'Indian/Comoro', 'America/Port_of_Spain', 'America/Belize', 'Asia/Brunei', 'America/Cayenne', 'America/Argentina/Ushuaia', 'Pacific/Guadalcanal', 'Indian/Mayotte', 'America/Guadeloupe', 'Africa/Sao_Tome', 'America/Antigua', 'America/St_Thomas', 'Pacific/Saipan', 'America/Coyhaique', 'Pacific/Guam', 'America/Eirunepe', 'Asia/Famagusta', 'Pacific/Apia', 'Pacific/Tarawa', 'Pacific/Bougainville', 'Pacific/Efate', 'Europe/Monaco', 'Europe/Malta', 'America/Juneau', 'Asia/Hovd', 'America/Aruba', 'Pacific/Tahiti', 'America/Cayman', 'America/Whitehorse', 'America/Ojinaga', 'Europe/Jersey', 'Europe/Gibraltar', 'Europe/Isle_of_Man', 'Pacific/Majuro', 'America/St_Lucia', 'America/St_Vincent', 'America/Grand_Turk', 'Indian/Mahe', 'Pacific/Tongatapu', 'America/Dawson_Creek', 'America/North_Dakota/New_Salem', 'Europe/Andorra', 'America/Bahia_Banderas', 'Atlantic/Azores', 'Australia/Broken_Hill', 'America/Swift_Current', 'America/Dominica', 'Europe/Guernsey', 'Asia/Anadyr', 'America/Indiana/Vincennes', 'Pacific/Kwajalein', 'America/Nuuk', 'Pacific/Palau', 'Pacific/Chuuk', 'Pacific/Rarotonga', 'Atlantic/Faroe', 'America/St_Kitts', 'Pacific/Galapagos', 'Pacific/Pago_Pago', 'Europe/Mariehamn', 'America/Kralendijk', 'Pacific/Kosrae', 'Europe/San_Marino', 'America/Sitka', 'Atlantic/Bermuda', 'America/Lower_Princes', 'America/Tortola', 'America/Menominee', 'America/Goose_Bay', 'America/Grenada', 'America/Iqaluit', 'Pacific/Easter', 'America/Indiana/Tell_City', 'Pacific/Pohnpei', 'America/Marigot', 'Pacific/Funafuti', 'America/Miquelon', 'America/Kentucky/Monticello', 'Europe/Vaduz', 'America/St_Barthelemy', 'America/Creston', 'Atlantic/St_Helena', 'Pacific/Chatham', 'America/Blanc-Sablon', 'America/Nome', 'America/Indiana/Knox', 'America/North_Dakota/Beulah', 'America/Inuvik', 'America/Noronha', 'Indian/Chagos', 'America/Rankin_Inlet', 'America/Atikokan', 'America/Fort_Nelson', 'America/Indiana/Winamac', 'Pacific/Nauru', 'Arctic/Longyearbyen', 'America/Indiana/Petersburg', 'Atlantic/Stanley', 'America/Anguilla', 'Pacific/Kiritimati', 'Pacific/Marquesas', 'America/Cambridge_Bay', 'America/Indiana/Vevay', 'Europe/Busingen', 'America/Metlakatla', 'America/Dawson', 'Indian/Christmas', 'Pacific/Wallis', 'Pacific/Gambier', 'America/Montserrat', 'Pacific/Norfolk', 'Europe/Vatican', 'America/Indiana/Marengo', 'America/Yakutat', 'America/Thule', 'Pacific/Niue', 'America/North_Dakota/Center', 'Pacific/Fakaofo', 'Indian/Cocos', 'Pacific/Pitcairn', 'Indian/Kerguelen', 'Atlantic/South_Georgia', 'Antarctica/Casey', 'Antarctica/Davis', 'Antarctica/DumontDUrville', 'Antarctica/Mawson', 'Antarctica/McMurdo', 'Antarctica/Palmer', 'Antarctica/Rothera', 'Antarctica/Syowa', 'Antarctica/Troll', 'Antarctica/Vostok', 'Antarctica/Macquarie', 'Australia/Eucla', 'Australia/Lindeman', 'Australia/Lord_Howe', 'America/Resolute', 'America/Danmarkshavn', 'America/Scoresbysund', 'Pacific/Kanton', 'Asia/Khandyga', 'Asia/Srednekolymsk', 'Asia/Ust-Nera', 'Pacific/Midway', 'Pacific/Wake', 'America/Adak'];

// Name, region (only where a country has two cities with the same name), country and time zone number
const cities = `Shanghai||CN|0
Chongqing||CN|0
Chengdu||CN|0
Beijing||CN|0
Guangzhou||CN|0
Shenzhen||CN|0
Kinshasa||CD|1
Istanbul||TR|2
Lagos||NG|3
Ho Chi Minh City||VN|4
Tianjin||CN|0
Wuhan||CN|0
Lahore||PK|5
Xi’an||CN|0
Mumbai||IN|6
São Paulo||BR|7
Mexico City||MX|8
Hangzhou||CN|0
Karachi||PK|5
Delhi||IN|6
Moscow||RU|9
Dhaka||BD|10
Seoul||KR|11
Harbin||CN|0
Tokyo||JP|12
Dongguan||CN|0
Cairo||EG|13
Hefei||CN|0
Johannesburg||ZA|14
Weifang||CN|0
Nanjing||CN|0
Shenyang||CN|0
Foshan||CN|0
London||GB|15
New York City||US|16
Jakarta||ID|17
Bengaluru||IN|6
Jinan||CN|0
Hanoi||VN|18
Taipei||TW|19
Lima||PE|20
Bogotá||CO|21
Dalian||CN|0
Hong Kong||HK|22
Baghdad||IQ|23
Wuzhong||CN|0
Qingdao||CN|0
Tehran||IR|24
Yantai||CN|0
Hyderabad||IN|6
Rio de Janeiro||BR|7
Suzhou|Jiangsu|CN|0
Zhengzhou||CN|0
Ahmedabad||IN|6
Abidjan||CI|25
Nanning||CN|0
Kunming||CN|0
Shijiazhuang||CN|0
Changchun||CN|0
Pudong||CN|0
Sydney||AU|26
Singapore||SG|27
Melbourne||AU|28
Dar es Salaam||TZ|29
Saint Petersburg||RU|9
Taiyuan||CN|0
Alexandria||EG|13
Bangkok||TH|18
Kano||NG|3
Santiago||CL|30
Cape Town||ZA|14
Peshawar||PK|5
Zibo||CN|0
Jeddah||SA|31
Chennai||IN|6
Kolkata||IN|6
Xiamen||CN|0
Surat||IN|6
Yangzhou||CN|0
Huai'an||CN|0
Guiyang||CN|0
Yangon||MM|32
Bao'an||CN|0
Kabul||AF|33
Nairobi||KE|34
Wuxi||CN|0
Giza||EG|13
Lanzhou||CN|0
Bamako||ML|35
Riyadh||SA|31
Fuzhou|Fujian|CN|0
Ürümqi||CN|36
New Taipei City||TW|19
Chattogram||BD|10
Addis Ababa||ET|37
Zaozhuang||CN|0
Zhongshan||CN|0
Shantou||CN|0
Los Angeles||US|38
Faisalabad||PK|5
Dubai||AE|39
Yokohama||JP|12
Ningbo||CN|0
Casablanca||MA|40
Ibadan||NG|3
Puyang|Zhejiang|CN|0
Ankara||TR|2
Shiyan||CN|0
Hohhot||CN|0
Berlin||DE|41
Tangshan||CN|0
Rawalpindi||PK|5
Lüliang||CN|0
Durban||ZA|14
Anshan||CN|0
Changzhou||CN|0
Busan||KR|11
Madrid||ES|42
Pyongyang||KP|43
Pune||IN|6
Datong||CN|0
Bursa||TR|2
Changsha|Hunan|CN|0
Quezon City||PH|44
Jaipur||IN|6
Huainan||CN|0
Surabaya||ID|17
Incheon||KR|11
Haikou|Hainan|CN|0
Caracas||VE|45
Kyiv||UA|46
İzmir||TR|2
Huizhou||CN|0
Buenos Aires||AR|47
Yinchuan||CN|0
Taichung||TW|19
Kanpur||IN|6
Toronto||CA|48
Quito||EC|49
Brisbane||AU|50
Luanda||AO|51
Baotou||CN|0
Osaka||JP|12
Linyi||CN|0
Baoding||CN|0
Kaohsiung||TW|19
Brooklyn||US|16
Guayaquil||EC|49
Belo Horizonte||BR|7
Minhang||CN|0
Bazhong||CN|0
Salvador||BR|52
Abuja||NG|3
Gazipur||BD|10
Chicago||US|53
Wenzhou||CN|0
Bekasi||ID|17
Dakar||SN|54
Haiphong||VN|18
Yunfu||CN|0
Mogadishu||SO|55
Kumasi||GH|56
Bandung||ID|17
Gujranwala||PK|5
Medan||ID|17
Lucknow||IN|6
Xining||CN|0
Ouagadougou||BF|57
Nagpur||IN|6
Fortaleza||BR|58
Cali||CO|21
Perth||AU|59
Daegu||KR|11
Algiers||DZ|60
Nanchang||CN|0
Baku||AZ|61
Nagoya||JP|12
Rome||IT|62
Queens||US|16
Houston||US|53
Mashhad||IR|24
Shaoxing||CN|0
Nantong||CN|0
Baoshan|Shanghai|CN|0
Gaziantep||TR|2
Lubumbashi||CD|63
Manaus||BR|64
Lusaka||ZM|65
Brasília||BR|7
Zhuhai||CN|0
Santo Domingo||DO|66
Lomé||TG|67
Multan||PK|5
Havana||CU|68
Depok|West Java|ID|17
Ordos||CN|0
Paris||FR|69
Coimbatore||IN|6
Qingyang||CN|0
Port Harcourt||NG|3
Pretoria||ZA|14
Córdoba||AR|70
Mbuji-Mayi||CD|63
Aleppo||SY|71
Kunshan||CN|0
Zunyi||CN|0
La Paz||BO|72
Lianyungang||CN|0
Medellín||CO|21
Puning||CN|0
Indore||IN|6
Brazzaville||CG|73
Tashkent||UZ|74
Ganzhou||CN|0
Almaty||KZ|75
Khartoum||SD|76
Hamburg||DE|41
Sapporo||JP|12
Songjiang||CN|0
Accra||GH|56
Curitiba||BR|7
Sanaa||YE|77
Conakry||GN|78
Tangerang||ID|17
Tijuana||MX|79
Hyderabad||PK|5
Beirut||LB|80
Jieyang||CN|0
Jilin||CN|0
Jiading||CN|0
Bucharest||RO|81
Camayenne||GN|78
Kakamega||KE|34
Shangqiu||CN|0
Nanchong||CN|0
Tainan||TW|19
Kaduna||NG|3
Omdurman||SD|76
Davao||PH|44
Thāne||IN|6
Iztapalapa||MX|8
Diyarbakır||TR|2
Santa Cruz de la Sierra||BO|72
Vadodara||IN|6
Adana||TR|2
Nanyang||CN|0
Abu Dhabi||AE|39
Palembang||ID|17
Sharjah||AE|39
Bhopal||IN|6
Jiangmen||CN|0
Benin City||NG|3
Jiangyin||CN|0
Fuyang||CN|0
Montréal||CA|48
Bayan Nur||CN|0
Chengtangcun||CN|0
Maracaibo||VE|45
Chaozhou||CN|0
Minsk||BY|82
Budapest||HU|83
Qingyuan||CN|0
Tai’an||CN|0
Rasapūdipalem||IN|6
Pimpri-Chinchwad||IN|6
Caloocan||PH|44
Warsaw||PL|84
Soweto||ZA|14
Semarang||ID|17
Puebla||MX|8
Vienna||AT|85
Barcelona||ES|42
Patna||IN|6
Mosul||IQ|23
Kallakurichi||IN|6
Kampala||UG|86
Changshu||CN|0
Rabat||MA|40
Recife||BR|87
Phoenix||US|88
Suzhou|Anhui|CN|0
Ecatepec de Morelos||MX|8
Lu’an||CN|0
Valencia||VE|45
Ludhiana||IN|6
Yancheng||CN|0
Novosibirsk||RU|89
Erbil||IQ|23
Fukuoka||JP|12
Taizhou|Jiangsu|CN|0
Daqing||CN|0
Kisangani||CD|63
Manila||PH|44
Wuhu||CN|0
Santiago de Querétaro||MX|8
Dazhou||CN|0
León de los Aldama||MX|8
Makkah||SA|31
Philadelphia||US|16
Phnom Penh||KH|90
Guilin||CN|0
Damascus||SY|71
Quetta||PK|5
Zhaoqing||CN|0
Onitsha||NG|3
Mianyang||CN|0
Auckland||NZ|91
Isfahan||IR|24
Wanzhou||CN|0
Astana||KZ|75
Harare||ZW|92
Monrovia||LR|93
Putian||CN|0
Kawasaki||JP|12
Goiânia||BR|7
San Antonio||US|53
Kobe||JP|12
Jinzhou|Liaoning|CN|0
Stockholm||SE|94
Ciudad Juárez||MX|95
Cần Thơ||VN|4
Munich||DE|41
Khulna||BD|10
Belém||BR|96
Yekaterinburg||RU|97
Porto Alegre||BR|7
Manhattan||US|16
Nashik||IN|6
Taizhou|Zhejiang|CN|0
Asunción||PY|98
Yiwu||CN|0
Zapopan||MX|8
Makassar||ID|99
Adelaide||AU|100
Quanzhou||CN|0
Madurai||IN|6
Jinhua||CN|0
Kyoto||JP|12
Cixi||CN|0
Changde||CN|0
Kuala Lumpur||MY|101
Kayseri||TR|2
Kaifeng||CN|0
Karaj||IR|24
Kathmandu||NP|102
Daejeon||KR|11
Baoji||CN|0
Suqian||CN|0
Liuzhou||CN|0
Tirunelveli||IN|6
Konya||TR|2
Zhangjiagang||CN|0
Hanjishart|Jammu and Kashmir|IN|6
Agra||IN|6
South Tangerang||ID|17
Tabriz||IR|24
Kharkiv||UA|46
Xinyang||CN|0
Jinjiang||CN|0
Faridabad||IN|6
Bozhou||CN|0
Qujing||CN|0
San Diego||US|38
Gwangju||KR|11
Zhanjiang||CN|0
Fushun||CN|0
Rājkot||IN|6
Luoyang|Henan|CN|0
Guadalajara||MX|8
The Bronx||US|16
Guankou||CN|0
Huế||VN|18
Milan||IT|62
Najafgarh||IN|6
Lianjiang||CN|0
N'Djamena||TD|103
Handan||CN|0
Bannu||PK|5
Yichang||CN|0
Antananarivo||MG|104
Heze||CN|0
Guarulhos||BR|7
Abobo||CI|25
Jamshedpur||IN|6
Douala||CM|105
Antalya||TR|2
Tbilisi||GE|106
Basrah||IQ|23
Dallas||US|53
Saitama||JP|12
Niamey||NE|107
Liupanshui||CN|0
Taguig||PH|44
Maoming||CN|0
Calgary||CA|108
Tripoli||LY|109
Madinah||SA|31
Yaoundé||CM|105
Batam||ID|17
Qinzhou||CN|0
Luohe||CN|0
Xiangyang||CN|0
Yangjiang||CN|0
Yixing||CN|0
Pimpri||IN|6
Da Nang||VN|4
Amman||JO|110
Budta||PH|44
Belgrade||RS|111
Biên Hòa||VN|4
Kananga||CD|63
Qingpu||CN|0
Montevideo||UY|112
Xuchang||CN|0
Kalyān||IN|6
Zigong||CN|0
Nizhniy Novgorod||RU|9
Jepara||ID|17
Maputo||MZ|113
Xuzhou||CN|0
Dammam||SA|31
Neijiang||CN|0
Shiraz||IR|24
Heshan||CN|0
Dombivali||IN|6
Kazan||RU|9
Jining|Shandong|CN|0
Barquisimeto||VE|45
Shubrā al Khaymah||EG|13
Putuo||CN|0
Port-au-Prince||HT|114
Suwon||KR|11
Liaocheng||CN|0
Jinzhong||CN|0
Callao||PE|20
Meerut||IN|6
Virār||IN|6
Nowrangapur||IN|6
Karbala||IQ|23
Changzhi|Shanxi|CN|0
Tianshui||CN|0
Sadr City||IQ|23
Yangpu||CN|0
Mombasa||KE|34
Mandalay||MM|32
Srinagar||IN|6
Barranquilla||CO|21
Chelyabinsk||RU|97
Mérida||MX|115
Hiroshima||JP|12
Santiago de los Caballeros||DO|66
Shymkent||KZ|75
Weinan||CN|0
Ghāziābād||IN|6
Matola||MZ|113
Dhanbad||IN|6
Arequipa||PE|20
Fes||MA|40
Gustavo Adolfo Madero||MX|8
Nouakchott||MR|116
Jiaxing||CN|0
Aurangabad||IN|6
Zhongwei||CN|0
Omsk||RU|117
Pikine||SN|54
Pekanbaru||ID|17
Panjin||CN|0
Prague||CZ|118
Varanasi||IN|6
Jiujiang||CN|0
Samara||RU|119
Aba||NG|3
Amritsar||IN|6
Birmingham||GB|15
Copenhagen||DK|120
Sofia||BG|121
Anyang||CN|0
Yerevan||AM|122
Vijayawada||IN|6
Fengxiang||CN|0
Bijie||CN|0
Monterrey||MX|123
Kigali||RW|124
Rostov-on-Don||RU|9
Zhuzhou||CN|0
Rui’an||CN|0
Malingao||PH|44
Touba||SN|54
Ufa||RU|97
Ranchi||IN|6
Zoucheng||CN|0
Shangrao||CN|0
Lilongwe||MW|125
Huaibei||CN|0
Maiduguri||NG|3
Xuhui||CN|0
Meishan||CN|0
Mwanza||TZ|29
Ulsan||KR|11
Sendai||JP|12
Krasnoyarsk||RU|126
Fuzhou|Jiangxi|CN|0
Bandar Lampung||ID|17
Guigang||CN|0
Oslo||NO|127
Jabalpur||IN|6
Ilorin||NG|3
Aden||YE|77
Bogor||ID|17
Ciudad Nezahualcoyotl||MX|8
Hengyang||CN|0
Prayagraj||IN|6
Trujillo||PE|20
Visakhapatnam||IN|6
Goyang-si||KR|11
Yulin||CN|0
Jodhpur||IN|6
Gwalior||IN|6
Jingzhou||CN|0
Gqeberha||ZA|14
Voronezh||RU|9
Xinxiang||CN|0
Yichun|Jiangxi|CN|0
Sokoto||NG|3
Jos||NG|3
Tangier||MA|40
Xianyang||CN|0
Mexicali||MX|79
Pointe-Noire||CG|73
Maceió||BR|128
Campinas||BR|7
Sanya||CN|0
Rangpur||BD|10
Kirkuk||IQ|23
Ashgabat||TM|129
Shaoguan||CN|0
Howrah||IN|6
Raipur||IN|6
Changwon||KR|11
Longyan||CN|0
Köln||DE|41
Dublin||IE|130
Tiruchirappalli||IN|6
Yongzhou||CN|0
Brussels||BE|131
Zamboanga||PH|44
Ottawa||CA|48
Huzhou||CN|0
Xinyi|Guangdong|CN|0
Volgograd||RU|132
Khartoum North||SD|76
Edmonton||CA|108
Wuwei||CN|0
Jacksonville||US|16
Fort Worth||US|53
Yishui||CN|0
Hanzhong||CN|0
Hezhou||CN|0
Kota||IN|6
Zhu Cheng City||CN|0
Dongying||CN|0
Luzhou||CN|0
San Jose||US|38
Sholapur||IN|6
Marrakesh||MA|40
Guatemala City||GT|133
Meizhou||CN|0
Yueyang||CN|0
Laiwu||CN|0
Lviv||UA|46
Esenyurt||TR|2
Perm||RU|97
Zaria||NG|3
Chiba||JP|12
Pingdingshan||CN|0
Ciudad Guayana||VE|45
Sargodha||PK|5
Dnipro||UA|46
Austin||US|53
Managua||NI|134
Bengbu||CN|0
Salé||MA|40
Jerusalem||IL|135
Chandigarh||IN|6
Feicheng||CN|0
Cebu City||PH|44
Sanhe|Hebei|CN|0
Guli||CN|0
Tiruppur||IN|6
Guwahati||IN|6
Xiangtan||CN|0
Linfen||CN|0
Victoria||HK|22
Zhenjiang||CN|0
Enugu||NG|3
Rosario||AR|70
Sulţānah||SA|31
Huludao||CN|0
Hubballi||IN|6
Padang||ID|17
Kitakyushu||JP|12
Taiz||YE|77
Kingston||JM|136
Baoshan|Yunnan|CN|0
Chihuahua||MX|137
Nay Pyi Taw||MM|32
Eskişehir||TR|2
Mysuru||IN|6
Chengde||CN|0
Salem||IN|6
São Luís||BR|58
Seongnam-si||KR|11
Cartagena||CO|21
Antipolo||PH|44
Columbus|Ohio|US|16
Sialkot||PK|5
Charlotte||US|16
Laibin||CN|0
Warri||NG|3
Naples||IT|62
Xiaogan||CN|0
Wuchuan||CN|0
Odesa||UA|46
Campo Grande||BR|138
Ziyang||CN|0
Bobo-Dioulasso||BF|57
Bahawalpur||PK|5
Quzhou||CN|0
Blantyre||MW|125
Donetsk||UA|46
Abū Ghurayb||IQ|23
Qom||IR|24
Bishkek||KG|139
Krasnodar||RU|9
Natal||BR|58
Pingxiang|Jiangxi|CN|0
Malang||ID|17
Cancún||MX|140
Indianapolis||US|141
Gurugram||IN|6
Bhubaneswar||IN|6
El Alto||BO|72
Zhoushan||CN|0
Qiqihar||CN|0
Mulenvos||AO|51
Sulaymaniyah||IQ|23
Marseille||FR|69
Bhiwandi||IN|6
Soshanguve||ZA|14
Laiyang||CN|0
Daye||CN|0
Teresina||BR|58
Ankang||CN|0
Jalandhar||IN|6
Rotterdam||NL|142
Langfang||CN|0
Lhasa||CN|0
Duque de Caxias||BR|7
Viana||AO|51
Jiaozuo||CN|0
Samarinda||ID|99
Benxi||CN|0
Wanxian||CN|0
Guang’an||CN|0
Johor Bahru||MY|101
Arifwala||PK|5
Pasig City||PH|44
Cheongju-si||KR|11
Kanayannur||IN|6
Tegucigalpa||HN|143
Bucheon-si||KR|11
Thanh Hóa||VN|18
Turin||IT|62
Al Ain City||AE|39
Libreville||GA|144
Saratov||RU|145
Ulan Bator||MN|146
Weihai||CN|0
Takeo||KH|90
Nova Iguaçu||BR|7
Cochabamba||BO|72
Ahvaz||IR|24
Vientiane||LA|147
São Bernardo do Campo||BR|7
Shangyu||CN|0
Xinyu||CN|0
Pietermaritzburg||ZA|14
Yibin||CN|0
Naucalpan de Juárez||MX|8
Kampung Baru Subang||MY|101
Bouaké||CI|25
Taicang||CN|0
San Francisco||US|38
Sakai||JP|12
Valencia||ES|42
Jinshan||CN|0
Chenzhou||CN|0
João Pessoa||BR|58
Bukavu||CD|63
Kraków||PL|84
Dandong||CN|0
Barcelona||VE|45
Bangui||CF|148
Hermosillo||MX|149
Bhayandar||IN|6
Culiacán||MX|150
Petaling Jaya||MY|101
Anqing||CN|0
Oran||DZ|60
Freetown||SL|151
San Pedro Sula||HN|143
Narela||IN|6
Xingtai||CN|0
Niigata||JP|12
Muscat||OM|152
Zarqa||JO|110
Çankaya||TR|2
Küçükçekmece||TR|2
Hamamatsu||JP|12
Kolwezi||CD|63
Vinh||VN|18
Thiruvananthapuram||IN|6
Zhaotong||CN|0
Panzhihua||CN|0
Chuzhou||CN|0
Seattle||US|38
Port Said||EG|13
Cúcuta||CO|21
Homs||SY|71
Xuancheng||CN|0
Ibb||YE|77
Tasikmalaya||ID|17
Nampula||MZ|113
Bujumbura||BI|153
Tyumen||RU|97
Erzurum||TR|2
Anshun||CN|0
Dodoma||TZ|29
Rajshahi||BD|10
Dera Ismail Khan||PK|5
Sorocaba||BR|7
Wuzhou||CN|0
Ipoh||MY|101
Qinhuangdao||CN|0
Benghazi||LY|109
Uberlândia||BR|7
Alīgarh||IN|6
Shaoyang||CN|0
Malatya||TR|2
Winnipeg||CA|154
Ōta|Tokyo|JP|12
Andijon||UZ|74
Bareilly||IN|6
Buraydah||SA|31
Hegang||CN|0
Morelia||MX|8
Riga||LV|155
Zhuanghe||CN|0
Amsterdam||NL|142
Cagayan de Oro||PH|44
Ma’anshan||CN|0
Shah Alam||MY|101
Bağcılar||TR|2
Shizuishan||CN|0
Kumamoto||JP|12
Oyo||NG|3
Serang||ID|17
Torreón||MX|123
Deyang||CN|0
Abeokuta||NG|3
Al Ḩudaydah||YE|77
Yangquan||CN|0
Akure||NG|3
Denver||US|156
Osasco||BR|7
Kikolo||AO|51
Maianga||AO|51
São José dos Campos||BR|7
Aihara||JP|12
Evaton||ZA|14
Valenzuela||PH|44
Muzaffarābād||PK|5
Okayama||JP|12
San Luis Potosí||MX|123
Aguascalientes||MX|8
General Santos||PH|44
Zhumadian||CN|0
Morādābād||IN|6
Sagamihara||JP|12
Mississauga||CA|48
Namangan||UZ|74
Zaporizhzhya||UA|46
Zanzibar||TZ|29
Saltillo||MX|123
Latakia||SY|71
Warangal||IN|6
Paranaque City||PH|44
Tolyatti||RU|119
Santo Domingo Oeste||DO|66
Santo Domingo Este||DO|66
Battagram||PK|5
Suez||EG|13
Ribeirão Preto||BR|7
Agadir||MA|40
Sarajevo||BA|157
Balikpapan||ID|99
Changning||CN|0
Bauchi||NG|3
Shizuoka||JP|12
Tunis||TN|158
Zhangjiakou||CN|0
Washington||US|16
Nashville||US|53
Fuxin||CN|0
Ta’if||SA|31
Changsha|Guangdong|CN|0
Huangshi||CN|0
Liaoyang||CN|0
Hlaingthaya||MM|32
Beira||MZ|113
Hongkou||CN|0
Zaragoza||ES|42
Sevilla||ES|42
Baise||CN|0
Pontianak||ID|159
Situbondo||ID|17
Agege||NG|3
Binzhou||CN|0
Oklahoma City||US|53
Yuncheng||CN|0
Dezhou||CN|0
Dushanbe||TJ|160
Cotonou||BJ|161
El Paso||US|156
Gorakhpur||IN|6
Guadalupe|Nuevo León|MX|123
Wrocław||PL|84
Denpasar||ID|99
Guntur||IN|6
Katsina||NG|3
Sanmenxia||CN|0
E’zhou||CN|0
Camama||AO|51
Tabuk||SA|31
Kitwe||ZM|65
Bulawayo||ZW|92
Mudanjiang||CN|0
Aracaju||BR|128
Joinville||BR|7
Athens||GR|162
Zagreb||HR|163
Leshan||CN|0
Santo André||BR|7
Vancouver||CA|164
Rizhao||CN|0
Helsinki||FI|165
Cheonan||KR|11
Acapulco de Juárez||MX|8
Dongcun||CN|0
Banjarmasin||ID|99
Puducherry||IN|6
Suining||CN|0
Brampton||CA|48
Huangpu||CN|0
Golfe||AO|51
Puyang|Henan|CN|0
Soacha||CO|21
Boston||US|16
Tlalnepantla||MX|8
Portland||US|38
Calumbo||AO|51
Tlaquepaque||MX|8
Frankfurt am Main||DE|41
Macau||MO|166
Palermo||IT|62
Izhevsk||RU|119
Colombo||LK|167
Maturín||VE|45
Amravati||IN|6
Lingyuan||CN|0
Detroit||US|168
Mingguang||CN|0
Osogbo||NG|3
Bikaner||IN|6
Jaboatão dos Guararapes||BR|87
Hoji ya Henda||AO|51
Las Vegas||US|38
Hwaseong-si||KR|11
Gold Coast||AU|50
Łódź||PL|84
Jeonju||KR|11
Chongming||CN|0
Al Aḩmadī||KW|169
Cuenca||EC|49
Chisinau||MD|170
Likasi||CD|63
Jambi City||ID|17
Hebi||CN|0
Comilla||BD|10
Tshikapa||CD|63
Chunian||PK|5
Kochi||IN|6
Memphis||US|53
Jingmen||CN|0
Barnaul||RU|171
Piura||PE|20
Siping||CN|0
Bhilai||IN|6
Ndola||ZM|65
Contagem||BR|7
Ulyanovsk||RU|172
Djibouti||DJ|173
Glasgow||GB|15
Panshan||CN|0
Louisville||US|174
Irkutsk||RU|175
Ansan-si||KR|11
Al Mansurah||EG|13
Kermanshah||IR|24
Jiaozhou||CN|0
Düsseldorf||DE|41
Suizhou||CN|0
Villa Nueva||GT|133
Khabarovsk||RU|176
Cuiabá||BR|177
Arusha||TZ|29
Feira de Santana||BR|52
Las Piñas||PH|44
Chizhou||CN|0
Coyoacán||MX|8
Stuttgart||DE|41
Ya'an||CN|0
Cuttack||IN|6
Borivli||IN|6
Chiclayo||PE|20
Yaroslavl||RU|9
Gothenburg||SE|94
Kawaguchi||JP|12
Bukit Rahman Putra||MY|101
Jhang Sadr||PK|5
Ha'il||SA|31
Bhavnagar||IN|6
Benoni||ZA|14
Vladivostok||RU|176
Tuxtla||MX|115
Kryvyy Rih||UA|46
Sanming||CN|0
Islamabad||PK|5
Sāngli||IN|6
Jamnagar||IN|6
Lubango||AO|51
Pokhara||NP|102
Shuangyashan||CN|0
Borama||SO|55
Luancheng||CN|0
Makhachkala||RU|9
Anyang-si||KR|11
Huambo||AO|51
Samarkand||UZ|178
Mengzi||CN|0
Kagoshima||JP|12
Mukalla||YE|77
Rasht||IR|24
Mar del Plata||AR|47
Essen||DE|41
Al Maḩallah al Kubrá||EG|13
Málaga||ES|42
Shekhupura||PK|5
Yingkou||CN|0
Zhangzhou||CN|0
Reynosa||MX|179
Thuận An||VN|4
Dortmund||DE|41
Baltimore||US|16
Pelentong||MY|101
Cimahi||ID|17
Londrina||BR|7
Bucaramanga||CO|21
Genoa||IT|62
Hachiōji||JP|12
Malacca||MY|101
Nha Trang||VN|4
Kerman||IR|24
Orūmīyeh||IR|24
Bahçelievler||TR|2
Tanta||EG|13
Jammu||IN|6
Iskandar Puteri||MY|101
Calamba||PH|44
Tlalpan||MX|8
Herāt||AF|33
Dongsheng||CN|0
Gujrat||PK|5
Tomsk||RU|180
Ümraniye||TR|2
Shihezi||CN|0
Nakuru||KE|34
Hamilton||CA|48
Irbid||JO|110
Manchester||GB|15
Kota Bharu||MY|101
Surrey||CA|164
Meknes||MA|40
Puente Alto||CL|30
Nyala||SD|76
Xinmin||CN|0
Dresden||DE|41
Orenburg||RU|97
Albuquerque||US|156
Bokāro||IN|6
Asmara||ER|181
Sukkur||PK|5
Milwaukee||US|53
Wenchang||CN|0
Ile-Ife||NG|3
Gombe||NG|3
Hamhŭng||KP|43
Kemerovo||RU|182
Nasiriyah||IQ|23
Bloemfontein||ZA|14
Sheffield||GB|15
Santiago de Cuba||CU|68
Cuautitlán Izcalli||MX|8
Benguela||AO|51
Chuxiong||CN|0
Balbala||DJ|173
Huaihua||CN|0
Sishui||CN|0
Muntinlupa||PH|44
Zahedan||IR|24
Banqiao||TW|19
Nanded||IN|6
Kozhikode||IN|6
Ulanqab||CN|0
Cabinda||AO|51
Pristina||XK|111
Ajegunle||NG|3
Ogbia||NG|3
Jiamusi||CN|0
Korla||CN|0
Kolhāpur||IN|6
Porto Velho||BR|183
San Miguel de Tucumán||AR|184
Kuantan||MY|101
Sevastopol||UA|185
Nellore||IN|6
Bremen||DE|41
Wanning||CN|0
Owerri||NG|3
Kota Kuala Muda||MY|101
Sungai Petani||MY|101
Xinzhou||CN|0
Kotō||JP|12
Kalaburagi||IN|6
Tucson||US|88
Selayang Baru Utara||MY|101
Vilnius||LT|186
Ajmer||IN|6
Pingdu||CN|0
Fresno||US|38
Mbeya||TZ|29
Juiz de Fora||BR|7
Jebel Ali||AE|39
Calabar||NG|3
Oujda||MA|40
Novokuznetsk||RU|182
Ryazan’||RU|9
Ji’an||CN|0
Sahiwal|Punjab|PK|5
Mersin||TR|2
Nilüfer||TR|2
Leeds||GB|15
Poznań||PL|84
Aqsu||CN|0
Ebute Ikorodu||NG|3
Ananindeua||BR|96
Tanggu||CN|0
Pasir Gudang||MY|101
Astrakhan||RU|187
Okara||PK|5
Nansana||UG|86
Kimhae||KR|11
Ar Raqqah||SY|71
Québec||CA|48
Cuauhtémoc|Mexico City|MX|8
Shangluo||CN|0
Himeji||JP|12
Ibagué||CO|21
Antwerp||BE|131
Assiut||EG|13
Hamadān||IR|24
Qionghai||CN|0
Aparecida de Goiânia||BR|7
Cangzhou||CN|0
Mohammadpur||BD|10
Surakarta||ID|17
Yuanping||CN|0
San Salvador||SV|188
Beihai||CN|0
Van||TR|2
Sacramento||US|38
Thủ Đức||VN|4
Üsküdar||TR|2
Penza||RU|9
Mazār-e Sharīf||AF|33
Kandahār||AF|33
Hengshui||CN|0
Dehradun||IN|6
Erode||IN|6
Lyon||FR|69
Salta||AR|189
Serra||BR|7
Esenler||TR|2
Daxing’anling||CN|0
Qui Nhon||VN|4
Al Fayyum||EG|13
Durgapur||IN|6
Utsunomiya||JP|12
Victoria de Durango||MX|123
Belford Roxo||BR|7
Lisbon||PT|190
Rahim Yar Khan||PK|5
Ulhasnagar||IN|6
Guangyuan||CN|0
Loni||IN|6
Siliguri||IN|6
Nuremberg||DE|41
Niterói||BR|7
Ujjain||IN|6
Hannover||DE|41
Edinburgh||GB|15
Macapá||BR|96
Xianning||CN|0
Toulouse||FR|69
Thembisa||ZA|14
Carrefour||HT|114
Matsuyama||JP|12
Bilimora||IN|6
Kasur||PK|5
Atlanta||US|16
Heroica Matamoros||MX|179
Makati City||PH|44
Tonghua||CN|0
Mianzhu, Deyang, Sichuan||CN|0
Naberezhnyye Chelny||RU|9
Lipetsk||RU|9
Kikwit||CD|1
Florianópolis||BR|7
Banan||CN|0
Newcastle||AU|26
Tuen Mun||HK|22
Zhangye||CN|0
Kirov||RU|191
Kashgar||CN|0
Mukim Pulai||MY|101
Najrān||SA|31
Zhoukou||CN|0
Leipzig||DE|41
Pingliang||CN|0
Duisburg||DE|41
Āsansol||IN|6
Arāk||IR|24
Maipú||CL|30
Homyel'||BY|82
Aktobe||KZ|192
Kota Kinabalu||MY|193
Talatona||AO|51
Kampung Larkin Lama||MY|101
Kota Damansara||MY|101
Jalalpur Pirwala||PK|5
Mangaluru||IN|6
Zhucheng||CN|0
Santa Marta||CO|21
Matsudo||JP|12
Hāthazāri||BD|10
Lapu-Lapu City||PH|44
Karagandy||KZ|75
Loudi||CN|0
Liverpool||GB|15
Sha Tin||HK|22
Dera Ghazi Khan||PK|5
Hecun||CN|0
Higashiosaka||JP|12
Pindi Bhattian||PK|5
Cheboksary||RU|9
Pohang||KR|11
Shanwei||CN|0
Montería||CO|21
Ruiru||KE|34
Valledupar||CO|21
Belagavi||IN|6
Ajman||AE|39
Jianshui||CN|0
Sancaktepe||TR|2
Port Sudan||SD|76
Toluca||MX|8
Ciudad López Mateos||MX|8
Al Khuşūş||EG|13
Jeju City||KR|11
Gdańsk||PL|84
Miami||US|16
Omaha||US|53
Nishinomiya||JP|12
Masina||CD|1
Sahāranpur||IN|6
Vellore||IN|6
Kurashiki||JP|12
Campos dos Goytacazes||BR|7
Angeles City||PH|44
Bhātpāra||IN|6
Jijiga||ET|37
Tula||RU|9
Najaf||IQ|23
Raleigh||US|16
Imus||PH|44
Xichang||CN|0
Malegaon||IN|6
Zaoyang||CN|0
São José do Rio Preto||BR|7
Caxias do Sul||BR|7
Karabağlar||TR|2
Okene||NG|3
Uijeongbu-si||KR|11
Bristol||GB|15
East London||ZA|14
Chéngguān Qū||CN|0
Yazd||IR|24
Hargeysa||SO|55
Ōita||JP|12
Jincheng||CN|0
Hongjiang||CN|0
Modīnagar||IN|6
Taoyuan||TW|19
Eldoret||KE|34
Kansas City|Missouri|US|53
Yan’an||CN|0
Kaliningrad||RU|194
Skopje||MK|195
Kupang||ID|99
Vereeniging||ZA|14
The Hague||NL|142
Long Beach||US|38
Gaya||IN|6
Iloilo||PH|44
Shouguang||CN|0
Jingdezhen||CN|0
Murcia||ES|42
Mesa||US|88
Halifax||CA|196
Morogoro||TZ|29
Marikina City||PH|44
Kenitra||MA|40
Seeb||OM|152
Cilegon||ID|17
Mykolayiv||UA|46
Fukuyama||JP|12
Staten Island||US|16
Nanping||CN|0
Pereira||CO|21
Ciudad Apodaca||MX|123
São João de Meriti||BR|7
Ambattur||IN|6
Kanazawa||JP|12
Gonder||ET|37
Mandaluyong City||PH|44
Mixco||GT|133
Paju||KR|11
Jardim Presidente Dutra||BR|7
Longshan||CN|0
Ikare||NG|3
Nova Vida||AO|51
Vũng Tàu||VN|4
Maracay||VE|45
Tamale||GH|56
Heyuan||CN|0
Dĩ An||VN|4
Kira||UG|86
Esna||EG|13
Huangshan||CN|0
Ḩamāh||SY|71
Jalgaon||IN|6
Kurnool||IN|6
Yola||NG|3
Tieling||CN|0
Rạch Giá||VN|4
Amagasaki||JP|12
Manado||ID|99
Santo Domingo de los Colorados||EC|49
Ţarţūs||SY|71
Mek'ele||ET|37
Nazrēt||ET|37
Colorado Springs||US|156
Huancayo||PE|20
Al Hillah||IQ|23
Mbandaka||CD|1
Malanje||AO|51
Namp’o||KP|43
Ciudad General Escobedo||MX|123
Bacolod City||PH|44
Virginia Beach||US|16
Wafangdian||CN|0
Mansilingan||PH|44
Kahama||TZ|29
Hsinchu||TW|19
Katsushika||JP|12
Bornova||TR|2
Rāmgundam||IN|6
Batman||TR|2
Yongji||CN|0
Lishui||CN|0
Udaipur||IN|6
Warder||ET|37
Wenshan City||CN|0
Eslamshahr||IR|24
Juba||SS|197
Muratpaşa||TR|2
Bắc Giang||VN|18
Şanlıurfa||TR|2
Kursk||RU|9
Maheshtala||IN|6
Nam Định||VN|18
Constantine||DZ|60
Patiāla||IN|6
Boksburg||ZA|14
Basuo||CN|0
Campina Grande||BR|58
Ensenada||MX|79
Elazığ||TR|2
Jundiaí||BR|7
Xochimilco||MX|8
Shyamnagar||IN|6
Dasmariñas||PH|44
Zhangjiajie||CN|0
Mataram||ID|99
Korhogo||CI|25
Piracicaba||BR|7
Fujisawa||JP|12
Bissau||GW|198
Zhongxiang||CN|0
Sandakan||MY|193
Mawlamyine||MM|32
Laval||CA|48
Palma||ES|42
Montes Claros||BR|7
Sunch’ŏn||KP|43
Sultangazi||TR|2
Uyo||NG|3
Bei’an||CN|0
Davangere||IN|6
Macheng||CN|0
Ado-Ekiti||NG|3
Manizales||CO|21
Masan||KR|11
Buôn Ma Thuột||VN|4
Stavropol||RU|9
Shuozhou||CN|0
Kashiwa||JP|12
Ogbomoso||NG|3
Tel Aviv||IL|135
Buenaventura|Valle del Cauca Department|CO|21
Welkom||ZA|14
Sham Shui Po||HK|22
Machida||JP|12
Zagazig||EG|13
Vinnytsya||UA|46
Ismailia||EG|13
Ningde||CN|0
Akola||IN|6
Kima Kieza||AO|51
Cusco||PE|20
Jiuquan||CN|0
Veracruz||MX|8
Bryansk||RU|9
Maltepe||TR|2
Sumgayit||AZ|61
Tando Bago||PK|5
Kuala Terengganu||MY|101
Toyota||JP|12
Matadi||CD|1
Al Kharj||SA|31
Wong Tai Sin||HK|22
Minna||NG|3
Mandaluyong||PH|44
Xalapa de Enríquez||MX|8
Rajpur Sonarpur||IN|6
Bratislava||SK|199
Taman Petaling||MY|101
Shinagawa||JP|12
Al Ḩasakah||SY|71
Luxor||EG|13
London||CA|48
Awasa||ET|37
Chimoio||MZ|113
Tando Allahyar||PK|5
Daloa||CI|25
Bogura||BD|10
Barra da Tijuca||BR|7
Dingxi||CN|0
Bamenda||CM|105
Tver||RU|9
Thái Nguyên||VN|18
Boa Vista||BR|200
Rio Branco||BR|201
Oakland||US|38
Christchurch||NZ|91
Korba||IN|6
Takamatsu||JP|12
Kowloon City||HK|22
Santos||BR|7
Tirana||AL|202
Petrolina||BR|87
Mauá||BR|7
San Juan||PR|203
Alor Setar||MY|101
Tongchuan||CN|0
Pasay||PH|44
Nuevo Laredo||MX|179
Toyama||JP|12
Tétouan||MA|40
Zürich||CH|204
Beylikdüzü||TR|2
Việt Trì||VN|18
Azcapotzalco||MX|8
Tampa||US|16
Bunamwaya||UG|86
Magnitogorsk||RU|97
Tulsa||US|53
Jhānsi||IN|6
Tseung Kwan O||HK|22
Ciudad Bolívar||VE|45
Kampung Kangkar Teberau||MY|101
Koumassi||CI|25
San Nicolás de los Garza||MX|123
Guyuan||CN|0
Minneapolis||US|53
Jayapura||ID|205
Thoothukudi||IN|6
Ardabīl||IR|24
Ballari||IN|6
Chaoyang||CN|0
Gaza||PS|206
Maringá||BR|7
Yokosuka||JP|12
Kom Ombo||EG|13
Nagasaki||JP|12
Gujangbagh||CN|0
Tonalá||MX|8
Zhijiang||CN|0
Panama City||PA|207
Uvira||CD|63
Hirakata||JP|12
Ivanovo||RU|9
Cumaná||VE|45
Newcastle||ZA|14
Gumi||KR|11
Brno||CZ|118
Jixi||CN|0
Diadema||BR|7
Kuching||MY|193
Gifu||JP|12
Caruaru||BR|87
Tongling||CN|0
Tarlac City||PH|44
Toyonaka||JP|12
Kassala||SD|76
Miyazaki||JP|12
Lekki||NG|3
Antofagasta||CL|30
Bhāgalpur||IN|6
Agartala||IN|6
Bida||NG|3
Bunia||CD|63
Antakya||TR|2
Quận Mười||VN|4
Sunshine Coast||AU|50
Kisumu||KE|34
Luhansk||UA|46
Bengkulu||ID|17
Barinas||VE|45
Hancheng||CN|0
Vitória da Conquista||BR|52
Wichita||US|53
Al Hoceïma||MA|40
Szczecin||PL|84
Delmas||HT|114
Liaozhong||CN|0
Vila Velha||BR|7
Bologna||IT|62
Sejong||KR|11
Cazenga||AO|51
Samsun||TR|2
Tallinn||EE|208
Tanga||TZ|29
El Obeid||SD|76
Lobito||AO|51
Saurimo||AO|51
Bauru||BR|7
Bello||CO|21
Pasto||CO|21
Gaomi||CN|0
Santa Fe||AR|70
San-Pédro||CI|25
Gauriganj||IN|6
Makurdi||NG|3
Palu||ID|99
Takoradi||GH|56
Samut Prakan||TH|18
Arlington|Texas|US|53
Khamis Mushait||SA|31
Ambato||EC|49
Carapicuíba||BR|7
Ojo de Agua||MX|8
Windhoek||NA|209
Abomey-Calavi||BJ|161
Bochum||DE|41
Suita||JP|12
Chak Jhumra||PK|5
Kahramanmaraş||TR|2
Chongzuo||CN|0
Okazaki||JP|12
Xico||MX|8
Iztacalco||MX|8
Kākināda||IN|6
Betim||BR|7
Las Palmas de Gran Canaria||ES|210
Cotabato||PH|44
Bawshar||OM|152
Latur||IN|6
Tanzhou||CN|0
Wellington||NZ|91
Mazatlán||MX|150
Nizhny Tagil||RU|97
Irapuato||MX|8
Ichinomiya||JP|12
Aswān||EG|13
Savar||BD|10
Iaşi||RO|81
Krugersdorp||ZA|14
Pānihāti||IN|6
Shibganj||BD|10
Caucaia||BR|58
Iquitos||PE|20
Toyohashi||JP|12
Hechuan||CN|0
Pétionville||HT|114
Utrecht||NL|142
Rajamahendravaram||IN|6
Cariacica||BR|7
Yogyakarta||ID|17
Dhule||IN|6
Yanzhou||CN|0
Minato||JP|12
Puchong||MY|101
Ondo||NG|3
Pingyin||CN|0
Rohtak||IN|6
Bhawana||PK|5
Rustenburg||ZA|14
Bakersfield||US|38
Xuanhua||CN|0
Emalahleni||ZA|14
Bafoussam||CM|105
Thủ Dầu Một||VN|4
Takasaki||JP|12
Seremban||MY|101
Miguel Hidalgo||MX|8
Nagano||JP|12
Tawau||MY|193
Cardiff||GB|15
Dachang||CN|0
Đống Đa||VN|18
Chitungwiza||ZW|92
Fenghuang||CN|0
Umuahia||NG|3
Puerto La Cruz||VE|45
Uşak||TR|2
Bharatpur||NP|102
Itaquaquecetuba||BR|7
Natore||BD|10
6th of October City||EG|13
Leicester||GB|15
Cascavel||BR|7
Canberra||AU|26
Avellaneda||AR|47
Praia Grande||BR|7
Nara-shi||JP|12
Florence||IT|62
Ahilyanagar||IN|6
Kollam||IN|6
Huanggang|Hubei|CN|0
Bradford||GB|15
Sukabumi||ID|17
Bilāspur||IN|6
Malabon||PH|44
Franca||BR|7
Cleveland||US|16
Iseyin||NG|3
Etobicoke||CA|48
Yenagoa||NG|3
Gboko||NG|3
Samba||AO|51
Olinda||BR|87
Pyeongtaek||KR|11
Petare||VE|45
Bến Cát||VN|4
Anqiu||CN|0
Alanya||TR|2
Larkana||PK|5
Al Qadarif||SD|76
Hrodna||BY|82
Cibinong||ID|17
Nawabshah||PK|5
New Orleans||US|53
Keelung||TW|19
Malmö||SE|94
Jizhou||CN|0
Manukau City||NZ|91
Maradi||NE|107
Burewala||PK|5
Ataşehir||TR|2
Blumenau||BR|7
Nanqiao||CN|0
Mingora||PK|5
Santarém||BR|211
Wuppertal||DE|41
Ulan-Ude||RU|175
Huocheng||CN|36
Ijebu Ode||NG|3
Maseru||LS|212
Bhilwara||IN|6
Aurora|Colorado|US|156
Viciebsk||BY|82
Sultanbeyli||TR|2
Taraz||KZ|75
Yangsan||KR|11
San Jose del Monte||PH|44
Abū al-Kahṣīb||IQ|23
Gwangmyeong||KR|11
Zanjan||IR|24
Neiva||CO|21
Iwaki||JP|12
Vladimir||RU|9
Tete||MZ|113
Bacoor||PH|44
Uberaba||BR|7
Wakayama||JP|12
Brahmapur||IN|6
Fengshan||TW|19
Fatih||TR|2
Misratah||LY|109
Cuíto||AO|51
Benito Juarez||MX|8
Qyzylorda||KZ|213
Sinjhoro||PK|5
Kawagoe||JP|12
Takatsuki||JP|12
Muzaffarpur||IN|6
Tapachula de Córdova y Ordóñez||MX|115
Lhoka||CN|0
Villahermosa||MX|115
Setapak||MY|101
Mahilioŭ||BY|82
Bandar Abbas||IR|24
Ras Al Khaimah||AE|39
Cabimas||VE|45
Kendari||ID|99
Honolulu||US|214
Anaheim||US|38
Tarsus||TR|2
Pengze||CN|0
Bahir Dar||ET|37
Punāsa||IN|6
Xilinhot||CN|0
São José dos Pinhais||BR|7
Quelimane||MZ|113
Arkhangel’sk||RU|9
Muzaffarnagar||IN|6
Hulunbuir||CN|0
Dumai||ID|17
Sikasso||ML|35
Sanandaj||IR|24
Chita||RU|215
San Pedro||PH|44
Alicante||ES|42
Bimbo||CF|148
Kalemyo||MM|32
Belfast||GB|15
Long Bien||VN|18
Camagüey||CU|68
Bilbao||ES|42
Ambon||ID|205
Brest||BY|82
Ribeirão das Neves||BR|7
Chifeng||CN|0
Central Coast||AU|26
Corrientes||AR|70
Hŭngnam||KP|43
Gwagwalada||NG|3
Avadi||IN|6
Yunlong||CN|0
Koshigaya||JP|12
Coventry||GB|15
Belgorod||RU|9
Toamasina||MG|104
Logan City||AU|50
Ōtsu||JP|12
Kosti||SD|76
Qitaihe||CN|0
Doha||QA|216
Kadapa||IN|6
Nakano||JP|12
Cirebon||ID|17
Turmero||VE|45
Tokorozawa||JP|12
Cabanatuan City||PH|44
Pizhou||CN|0
Dire Dawa||ET|37
Annaba||DZ|60
Nice||FR|69
Iligan||PH|44
Soledad||CO|21
Temara||MA|40
Paulista||BR|87
Obalende||NG|3
Kukatpally||IN|6
Laixi||CN|0
Dihok||IQ|23
Kaluga||RU|9
Bắc Từ Liêm||VN|4
Celaya||MX|8
Serekunda||GM|217
Kafrul||BD|10
Karşıyaka||TR|2
Port-Vladimir||RU|9
Makiyivka||UA|46
Cuernavaca||MX|8
Markham||CA|48
São Vicente||BR|7
Kaesŏng||KP|43
Tungi||BD|10
Randburg||ZA|14
Safi||MA|40
Simferopol||UA|185
Lublin||PL|84
Pelotas||BR|7
San José||CR|218
Orlando||US|16
Viña del Mar||CL|30
Qazvin||IR|24
Asahikawa||JP|12
Kāmārhāti||IN|6
Tepic||MX|150
Wŏnju||KR|11
Wad Medani||SD|76
Quận Mười Một||VN|4
Nukus||UZ|178
Konak||TR|2
Maebashi||JP|12
Kita||JP|12
Ciudad Victoria||MX|123
Soledad de Graciano Sánchez||MX|8
Kochi||JP|12
Bielefeld||DE|41
Blida||DZ|60
Kwai Chung||HK|22
Mandaue City||PH|44
Ganja||AZ|61
Khorramshahr||IR|24
Bonn||DE|41
Mathura||IN|6
Hechi||CN|0
Bydgoszcz||PL|84
Smolensk||RU|9
Oral||KZ|219
Khorramabad||IR|24
Soyapango||SV|188
Tongshan||CN|0
Guédiawaye||SN|54
Plovdiv||BG|121
Ciudad Obregón||MX|149
Wŏnsan||KP|43
Pavlodar||KZ|75
Chānda||IN|6
Canoas||BR|7
Kōriyama||JP|12
Sochi||RU|9
Aksaray||TR|2
Vijayapura||IN|6
Chipata||ZM|65
Chongjin||KP|43
Yanji||CN|0
Roodepoort||ZA|14
Pucallpa||PE|20
Mogi das Cruzes||BR|7
Córdoba||ES|42
Birkenhead||GB|15
Nantes||FR|69
Ilesa||NG|3
Pekalongan||ID|17
Bhatara||BD|10
Espoo||FI|165
Kikuyu||KE|34
Kluang||MY|101
Lincang||CN|0
Nottingham||GB|15
Ramiros||AO|51
Al ‘Amārah||IQ|23
Volzhsky||RU|132
Vaughan||CA|48
Xingyi||CN|0
Shivamogga||IN|6
Alwar||IN|6
Uíge||AO|51
Taubaté||BR|7
Ixtapaluca||MX|8
Osh||KG|139
Portoviejo||EC|49
Villavicencio||CO|21
Man’gyŏngdae-ri||KP|43
Camaçari||BR|52
San Miguelito||PA|207
Shāhjānpur||IN|6
Lexington||US|16
Tantou||CN|0
Suzano||BR|7
Anápolis||BR|7
Kaech’ŏn||KP|43
Jūnāgadh||IN|6
Islington||GB|15
Hoa Lư||VN|18
Holguín||CU|68
Öskemen||KZ|75
Tsuen Wan||HK|22
Zinder||NE|107
Saransk||RU|9
Al Diwaniyah||IQ|23
Varna||BG|121
Hafizabad||PK|5
Marne La Vallée||FR|69
Palangkaraya||ID|159
Damanhur||EG|13
Chiniot||PK|5
Popayán||CO|21
Reading||GB|15
Geita||TZ|29
Constanţa||RO|81
New Delhi||IN|6
Thessaloníki||GR|162
Thiès||SN|54
Naha||JP|12
Riverside||US|38
Baicheng||CN|0
Chimbote||PE|20
Bari||IT|62
Barueri||BR|7
Corpus Christi||US|53
Thrissur||IN|6
Cherepovets||RU|9
Eloy Alfaro||EC|49
Al-Kut||IQ|23
Muar||MY|101
Şişli||TR|2
Lexington-Fayette||US|16
Maroua||CM|105
Kingston upon Hull||GB|15
Preston||GB|15
Lianshan||CN|0
Denizli||TR|2
Ikeja||NG|3
New Cairo||EG|13
Vitória||BR|7
Palmira||CO|21
Vologda||RU|9
Iligan City||PH|44
Catania||IT|62
Nizāmābād||IN|6
Cincinnati||US|16
Percut||ID|17
Coatzacoalcos||MX|8
Santa Ana||US|38
Sariwŏn-si||KP|43
Botshabelo||ZA|14
Butuan||PH|44
Shahrīār||IR|24
Qods||IR|24
Gia Lâm||VN|18
Kurgan||RU|97
Tampico||MX|123
Akowonjo||NG|3
Cabuyao||PH|44
Tabora||TZ|29
Kasugai||JP|12
An Nhơn||VN|4
Alimosho||NG|3
Ciudad Benito Juárez||MX|123
Münster||DE|41
Mannheim||DE|41
Karawang||ID|17
Akita||JP|12
Tumkūr||IN|6
Chinju||KR|11
Parbhani||IN|6
Hisar||IN|6
Iksan||KR|11
Fīrozābād||IN|6
Palmas||BR|220
Vladikavkaz||RU|9
Port-de-Paix||HT|114
Damietta||EG|13
Posadas||AR|70
Parauapebas||BR|96
Brakpan||ZA|14
Stockton||US|38
Juazeiro do Norte||BR|58
Yokkaichi||JP|12
Kulti||IN|6
Tláhuac||MX|8
Sapele||NG|3
Kashan||IR|24
Kāshān||IR|24
Pittsburgh||US|16
Armenia||CO|21
Santa Catarina||MX|123
Sumbawanga||TZ|29
Orël||RU|9
Akashi||JP|12
Hai Bà Trưng||VN|18
Kurume||JP|12
Graz||AT|85
Saint Paul||US|53
Nghi Sơn||VN|18
Karnāl||IN|6
Changyi||CN|0
Ciudad del Este||PY|98
Rosetta||EG|13
Barddhamān||IN|6
Kediri||ID|17
Solwezi||ZM|65
Augsburg||DE|41
Valladolid||ES|42
Miri||MY|193
Xinyi|Jiangsu|CN|0
Mardan||PK|5
Surgut||RU|97
Swansea||GB|15
San Pablo||PH|44
Newcastle upon Tyne||GB|15
Gundupālaiyam||IN|6
Várzea Grande||BR|177
Gatineau||CA|48
Yangshuo||CN|0
Biñan||PH|44
Winejok||SS|197
Mérida||VE|45
Linqu||CN|0
Uruapan||MX|8
Pātan||NP|102
Fergana||UZ|74
Bahía Blanca||AR|47
Santol||PH|44
Kaolack||SN|54
Jember||ID|17
Aomori||JP|12
Bārāsat||IN|6
Mulugu||IN|6
Foz do Iguaçu||BR|7
Bihār Sharīf||IN|6
Zaxo||IQ|23
Tegal||ID|17
Grozny||RU|9
Boma||CD|1
Bāli||IN|6
Pu'er||CN|0
Rāmpur||IN|6
Darbhanga||IN|6
Panipat||IN|6
Mwene||CD|63
Białystok||PL|84
São José|Santa Catarina|BR|7
Rufisque||SN|54
Murmansk||RU|9
Tirupati||IN|6
Southend-on-Sea||GB|15
Petrópolis||BR|7
Guarujá||BR|7
Itajaí||BR|7
Lincoln||US|53
Phu Quoc||VN|4
Baiyin||CN|0
Fukushima||JP|12
Bergen||NO|127
Greater Noida||IN|6
Noida||IN|6
Tambov||RU|9
Vigo||ES|42
Aizawl||IN|6
Banjarbaru||ID|99
Thanh Xuân||VN|18
Al Hufūf||SA|31
Cholula||MX|8
Gandhinagar||IN|6
Semey||KZ|75
Cầu Giấy||VN|18
Dindigul||IN|6
Ponta Grossa||BR|7
Gaozhou||CN|0
Kamoke||PK|5
Limeira||BR|7
Thanjavur||IN|6
Kariega||ZA|14
Adıyaman||TR|2
Al Mubarraz||SA|31
Resistencia||AR|70
Morioka||JP|12
Atyrau||KZ|221
Xiuying||CN|0
San Cristóbal||VE|45
Cileungsi||ID|17
Karīmnagar||IN|6
Victoria||CA|164
Anchorage||US|222
Dewas||IN|6
Batna||DZ|60
Kaunas||LT|186
Sonīpat||IN|6
Machala||EC|49
Wiesbaden||DE|41
Meads||US|16
Kabwe||ZM|65
Sinŭiju||KP|43
Ibaraki||JP|12
Bắc Ninh||VN|18
Ichalkaranji||IN|6
Phú Mỹ||VN|4
Ceilândia||BR|7
Katowice||PL|84
Adapazarı||TR|2
Cluj-Napoca||RO|81
Gunpo||KR|11
Songea||TZ|29
Butembo||CD|63
Tacna||PE|20
Tin Shui Wai||HK|22
Long Xuyên||VN|4
Bathinda||IN|6
Henderson||US|38
Jālna||IN|6
Sekondi||GH|56
São Gonçalo||BR|7
Kyengera||UG|86
Greensboro||US|16
Haifa||IL|135
Århus||DK|120
Dengzhou||CN|0
Artux||CN|36
Chuncheon||KR|11
Alto Barinas||VE|45
Mbour||SN|54
Brighton||GB|15
Karlsruhe||DE|41
Port Moresby||PG|223
Minya||EG|13
Plano||US|53
Marabá||BR|96
Ichihara||JP|12
Qibao||CN|0
Kirāri Sulemānnagar||IN|6
Cainta||PH|44
Satna||IN|6
Geelong||AU|28
Chernihiv||UA|46
Xinyuan||CN|0
Chapecó||BR|7
Ba Vì||VN|18
Valparaíso||CL|30
Ica||PE|20
Purnia||IN|6
Newark||US|16
Itagüí||CO|21
Villa Nicolás Romero||MX|8
Gebze||TR|2
Lichinga||MZ|113
Narsingdi||BD|10
Zeytinburnu||TR|2
Ostrava||CZ|118
Sfax||TN|158
Zumpango||MX|8
Merkezefendi||TR|2
Madison||US|53
Bukhara||UZ|178
Wollongong||AU|26
Volta Redonda||BR|7
St. Louis||US|53
Poltava||UA|46
Sumaré||BR|7
Brāhmanbāria||BD|10
Efon-Alaaye||NG|3
Binjai||ID|17
Pematangsiantar||ID|17
Petrozavodsk||RU|9
Enshi||CN|0
Taganrog||RU|9
Santa Teresa del Tuy||VE|45
Quảng Ngãi||VN|4
Qarshi||UZ|178
Tanghe||CN|0
San Francisco Coacalco||MX|8
Sincelejo||CO|21
Kasangati||UG|86
Khomeynī Shahr||IR|24
Kostroma||RU|9
Imphal||IN|6
Gagnoa||CI|25
Ulu Bedok||SG|27
Bedok New Town||SG|27
Owo||NG|3
Suncheon||KR|11
Fangchenggang||CN|0
Komsomolsk-on-Amur||RU|176
Abbottabad||PK|5
Kaili||CN|0
Hakodate||JP|12
Yamoussoukro||CI|25
Bab Ezzouar||DZ|60
Strasbourg||FR|69
Klein||US|53
Saugor||IN|6
Neihu||TW|19
Tsu||JP|12
Xingning||CN|0
Linxia Chengguanzhen||CN|0
Khmelnytskyi||UA|46
Kushinagar||IN|6
Saddiqabad||PK|5
Loja||EC|49
Tai Po||HK|22
Isfara||TJ|160
Luena||AO|51
Taboão da Serra||BR|7
Istaravshan||TJ|160
Turpan||CN|0
Rourkela||IN|6
Yao||JP|12
Banī Suwayf||EG|13
Imperatriz||BR|58
Nagar Naluākot||BD|10
Guantánamo||CU|68
Baguio||PH|44
Ar Rayyān||QA|216
Polokwane||ZA|14
Ljubljana||SI|224
Jalālābād||AF|33
Deir ez-Zor||SY|71
Gijón||ES|42
Santa Maria|Rio Grande do Sul|BR|7
Parnamirim||BR|58
Hafar Al-Batin||SA|31
Kakogawachō-honmachi||JP|12
Quận Sáu||VN|4
Mỹ Tho||VN|4
Mito||JP|12
Derby||GB|15
Petaẖ Tiqva||IL|135
Dessie||ET|37
Hạ Long||VN|18
Gelsenkirchen||DE|41
Longling County||CN|0
Cherkasy||UA|46
Malolos||PH|44
Southampton||GB|15
Kapar||MY|101
Çorum||TR|2
Ghulja||CN|36
Merlo||AR|47
Yeosu||KR|11
Durg||IN|6
Fuling||CN|0
Mokpo||KR|11
Birgañj||NP|102
Yoshkar-Ola||RU|9
Russeifa||JO|110
Banda Aceh||ID|17
Shibīn al Kawm||EG|13
Mirpur Khas||PK|5
Sengkang New Town||SG|27
Floridablanca||CO|21
Tokushima||JP|12
Sterlitamak||RU|97
Anantapur||IN|6
Gyeongsan-si||KR|11
Sohag||EG|13
Nagaoka||JP|12
Saint-Marc||HT|114
Governador Valadares||BR|7
São Carlos||BR|7
Bagerhat||BD|10
Az-Zuhūr||EG|13
Hà Tĩnh||VN|18
Saskatoon||CA|225
Chengzhong||CN|0
Djelfa||DZ|60
Chula Vista||US|38
Shimonoseki||JP|12
Toledo||US|16
Ulanhot||CN|0
Kibaha||TZ|29
Hulan Ergi||CN|0
Bordeaux||FR|69
Aachen||DE|41
Gent||BE|131
Gravataí||BR|7
Cité Soleil||HT|114
Mantampay||PH|44
Ratlām||IN|6
Nogales||MX|149
El Daein||SD|76
Donghai||CN|0
Dezful||IR|24
Gunsan||KR|11
Mossoró||BR|58
Macaé||BR|7
Rānipet||IN|6
Porto-Novo||BJ|161
Chernivtsi||UA|46
Jersey City||US|16
Manta||EC|49
Reno||US|38
Bégoua||CF|148
Riobamba||EC|49
Sivas||TR|2
Dourados||BR|138
Rondonópolis||BR|177
Wolverhampton||GB|15
Huayin||CN|0
Pasarkemis||ID|17
Fanling||HK|22
Chiayi City||TW|19
Dongtai||CN|0
Fuchū||JP|12
Jurong Town||SG|27
Marāgheh|East Azerbaijan|IR|24
Marāgheh|Razavi Khorasan|IR|24
Quilmes||AR|47
Fukui-shi||JP|12
Lal Bahadur Nagar||IN|6
Mönchengladbach||DE|41
Bagong Silang||PH|44
Zhytomyr||UA|46
Karamay||CN|0
Arrah||IN|6
Tongliao||CN|0
Bariadi||TZ|29
Antsirabe||MG|104
Chandler||US|88
Yei||SS|197
Tampere||FI|165
Mahajanga||MG|104
Minato City||JP|12
Fort Wayne||US|141
Plymouth||GB|15
Nianbo||CN|0
Skardu||PK|5
Marawi City||PH|44
Embu das Artes||BR|7
Qo‘qon||UZ|74
Tacloban||PH|44
Rishon LeTsiyyon||IL|135
São José de Ribamar||BR|58
Changle||CN|0
Gajuwaka||IN|6
Srīpur||BD|10
Jining|Inner Mongolia|CN|0
Hiratsuka||JP|12
Stoke-on-Trent||GB|15
Buffalo||US|16
Verona||IT|62
Ðà Lạt||VN|4
San Salvador de Jujuy||AR|226
Durham||US|16
Etāwah||IN|6
Gasteiz / Vitoria||ES|42
Rugao||CN|0
Gómez Palacio||MX|123
St. Petersburg||US|16
L'Hospitalet de Llobregat||ES|42
Gdynia||PL|84
Cilacap||ID|17
Irvine||US|38
Kitchener||CA|48
Suicheng||CN|0
Nada||CN|0
Los Mochis||MX|150
Bratsk||RU|175
Pachuca de Soto||MX|8
Chingola||ZM|65
Sumy||UA|46
Milton Keynes||GB|15
Indaiatuba||BR|7
Laredo||US|53
Juazeiro||BR|52
Vila Flor||AO|51
Germiston||ZA|14
Parakou||BJ|161
Isiro||CD|63
Sari||IR|24
Tarakan||ID|99
Kenema||SL|151
Oaxaca||MX|8
Mossamedes||AO|51
Al Madīnah||IQ|23
Hobart||AU|227
Ikot Ekpene||NG|3
Woodlands||SG|27
Hanam||KR|11
Mueang Nonthaburi||TH|18
Muridke||PK|5
Saint-Louis||SN|54
Batu Caves||MY|101
Novo Hamburgo||BR|7
Jurong West||SG|27
Singkawang||ID|159
Cox’s Bāzār||BD|10
Cotia||BR|7
Marg‘ilon||UZ|74
Ambarnath||IN|6
Godomè||BJ|161
Naihāti||IN|6
Braşov||RO|81
Xuân Lộc||VN|4
Richards Bay||ZA|14
Qina||EG|13
Bharatpur||IN|6
Vantaa||FI|165
Porto||PT|190
Kiel||DE|41
El Fasher||SD|76
Thiès Nones||SN|54
Suihua||CN|0
Los Teques||VE|45
Santiago del Estero||AR|70
Sétif||DZ|60
Begusarai||IN|6
Borūjerd||IR|24
Qarchak||IR|24
Afyonkarahisar||TR|2
İskenderun||TR|2
Maracanaú||BR|58
Ota||NG|3
Thika||KE|34
San Fernando||PH|44
Menongue||AO|51
Jacareí||BR|7
Jimma||ET|37
Timişoara||RO|81
Santa Clara||CU|68
Iwo||NG|3
A Coruña||ES|42
Libertad||PH|44
La Paz||MX|150
Kelar||IQ|23
Niš||RS|111
Singa||SD|76
San Bernardo||CL|30
Sōka||JP|12
Mzuzu||MW|125
Navotas||PH|44
Tiruvottiyūr||IN|6
Burnaby||CA|164
Lubbock||US|53
Thị Trấn Đông Triều||VN|18
Yamagata||JP|12
Tehuacán||MX|8
Guarenas||VE|45
Laferrere||AR|47
Montpellier||FR|69
Jimeta||NG|3
Częstochowa||PL|84
Gāndhīdhām||IN|6
Beibei||CN|0
Insein||MM|32
City of Westminster||GB|15
Gilbert||US|88
Chemnitz||DE|41
Paraná||AR|70
San Miguel||SV|188
Shijie||CN|0
Chitato||AO|51
Orsk||RU|97
Beykoz||TR|2
Vanderbijlpark||ZA|14
Coro||VE|45
Americana||BR|7
Hami||CN|0
Gaborone||BW|228
Al ‘Āshir min Ramaḑān||EG|13
Mau||IN|6
Puerto Montt||CL|30
Northampton||GB|15
Juliaca||PE|20
Fuji||JP|12
Gyeongju||KR|11
Águas Lindas de Goiás||BR|7
Sinfra||CI|25
Kaliakair||BD|10
Syktyvkar||RU|9
Gorgān||IR|24
Nizhnevartovsk||RU|97
Shahkot||PK|5
Groningen||NL|142
Biratnagar||NP|102
Braunschweig||DE|41
Valera||VE|45
Sīkar||IN|6
Bago||MM|32
Magdeburg||DE|41
Baruta||VE|45
Magé||BR|7
Trabzon||TR|2
Tri-Cities||US|38
Jessore||BD|10
Manisa||TR|2
Arapiraca||BR|128
Rivne||UA|46
Padangsidempuan||ID|17
Probolinggo||ID|17
Sabzevar||IR|24
Musaffah||AE|39
Sasebo||JP|12
Angarsk||RU|175
Ramagundam||IN|6
Hāpur||IN|6
Chigasaki||JP|12
Toli-Toli||ID|99
Chōfu||JP|12
Berbera||SO|55
Jiyuan||CN|0
Yamato||JP|12
Man||CI|25
Bahawalnagar|Punjab|PK|5
Novorossiysk||RU|9
Tsukuba||JP|12
Arica||CL|30
Peñalolén||CL|30
Rio Verde||BR|7
Laohekou||CN|0
Hải Dương||VN|18
Winston-Salem||US|16
Farrukhābād||IN|6
Matsumoto||JP|12
Alappuzha||IN|6
Itapevi||BR|7
Katihar||IN|6
Ciudad Ojeda||VE|45
Gucun||CN|0
Glendale|Arizona|US|88
Xiulin||CN|0
Navegantes||AO|51
Itaboraí||BR|7
Klang||MY|101
Golestān||IR|24
Khimki||RU|9
Horlivka||UA|46
Nacala||MZ|113
Xiantao||CN|0
Nalchik||RU|9
Hachinohe||JP|12
Sete Lagoas||BR|7
Osan||KR|11
Lille||FR|69
Neyagawa||JP|12
Ormoc||PH|44
Cabo Frio||BR|7
Magdalena Contreras||MX|8
Nāgarpur||BD|10
Kasulu||TZ|29
Ngaoundéré||CM|105
Ivano-Frankivsk||UA|46
Balıkesir||TR|2
Temuco||CL|30
Norfolk||US|16
Krefeld||DE|41
Halle (Saale)||DE|41
Sri Ganganagar||IN|6
Marília||BR|7
Amarapura||MM|32
Kilamba||AO|51
Āmol||IR|24
Freiburg||DE|41
Batangas||PH|44
Al Jubayl||SA|31
Tŏkch’ŏn||KP|43
Oldham||GB|15
Pathein||MM|32
Hialeah||US|16
Kunri||PK|5
Sylhet||BD|10
Paarl||ZA|14
Garland||US|53
Podgorica||ME|229
Scottsdale||US|88
Hortolândia||BR|7
Irving||US|53
Centurion||ZA|14
Qingzhou||CN|0
Pākdasht||IR|24
Kajang||MY|101
Eindhoven||NL|142
Boise||US|230
Batumi||GE|106
Rewa||IN|6
Yakutsk||RU|231
Bole||CN|0
Muzaffargarh||PK|5
Chesapeake||US|16
Uluberiya||IN|6
Ipatinga||BR|7
Dali||CN|0
Najafābād||IR|24
Thành Phố Bà Rịa||VN|4
Georgetown||GY|232
Xiangxiang||CN|0
Kismayo||SO|55
North Las Vegas||US|38
Elche||ES|42
Presidente Prudente||BR|7
Sivakasi||IN|6
Kindu||CD|63
Digri||PK|5
Nizhnekamsk||RU|9
Karur||IN|6
Lubuklinggau||ID|17
Craiova||RO|81
Rāichūr||IN|6
Pallāvaram||IN|6
Danlí||HN|143
Yongkang||TW|19
Bo||SL|151
Granada||ES|42
Ooty||IN|6
Saga||JP|12
Magugpo Poblacion||PH|44
Dzerzhinsk||RU|9
Pemba||MZ|113
Geoje||KR|11
Teluk Intan||MY|101
Singida||TZ|29
Kigoma||TZ|29
Colombo||BR|7
Fremont||US|38
Viamão||BR|7
Jiayuguan||CN|0
Abadan||IR|24
Taytay||PH|44
Phổ Yên||VN|18
Neuquén||AR|189
Divinópolis||BR|7
Türkmenabat||TM|129
Sơn Tây||VN|18
Ninh Hòa||VN|4
Pasir Mas||MY|101
Purwokerto||ID|17
José C. Paz||AR|47
Marka||SO|55
Pāli||IN|6
Ḩalwān||EG|13
Atani||NG|3
Mariupol||UA|46
Bnei Brak||IL|135
Huanren||CN|0
Changzheng||CN|0
Kasukabe||JP|12
Paris 15 Vaugirard||FR|69
Windsor||CA|48
Hosūr||IN|6
Spokane||US|38
Tripoli||LB|80
Longueuil||CA|48
Ordu||TR|2
San Fernando de Apure||VE|45
Croix-des-Bouquets||HT|114
Lucena||PH|44
Yishun New Town||SG|27
Vizianagaram||IN|6
Ashdod||IL|135
Jinchang||CN|0
Phan Thiết||VN|4
Şabyā||SA|31
Netanya||IL|135
Ciudad Lineal||ES|42
Meycauayan||PH|44
Bexley||GB|15
Aliayabiagba||NG|3
Nassau||BS|233
San Lorenzo||PY|98
Rennes||FR|69
Mohammedia||MA|40
Guatire||VE|45
Tanjung Pinang||ID|17
Baton Rouge||US|53
Criciúma||BR|7
Sosnowiec||PL|84
Turkistan||KZ|75
Klerksdorp||ZA|14
Staryy Oskol||RU|9
Ageo||JP|12
Gusau||NG|3
Kamyanske||UA|46
Radom||PL|84
Paya Terubong||MY|101
Richmond|Virginia|US|16
Chang-hua||TW|19
Changhua||TW|19
Điện Bàn||VN|4
Takarazuka||JP|12
Nzérékoré||GN|78
Regina||CA|225
Cà Mau||VN|4
Shrīrāmpur||IN|6
Pangkalpinang||ID|17
Huanggang|Guangdong|CN|0
Quthbullapur||IN|6
Mubi||NG|3
Varāmīn||IR|24
Batu||ID|17
Somerset West||ZA|14
Luton||GB|15
Ternopil||UA|46
Bitung||ID|99
Mymensingh||BD|10
Blagoveshchensk||RU|231
Nadiād||IN|6
Kumba||CM|105
Košice||SK|199
Kremenchuk||UA|46
Jingling||CN|0
Nāgercoil||IN|6
Sucre||BO|72
Mutare||ZW|92
Ōta|Gunma|JP|12
Puerto Vallarta||MX|8
Minamirinkan||JP|12
Cork||IE|130
Atsugi||JP|12
Heihe||CN|0
Mango||IN|6
Sinop||BR|177
Paramaribo||SR|234
Klungkung||ID|99
Narayanganj||BD|10
NIA Valencia||PH|44
Tongchuanshi||CN|0
Concepción||CL|30
Ramadi||IQ|23
Paradise||US|38
Tacoma||US|38
Mainz||DE|41
Velikiy Novgorod||RU|9
Sungai Buloh||MY|101
Puerto Princesa||PH|44
Palhoça||BR|7
Xintai||CN|0
El Tigre||VE|45
Haeju||KP|43
Formosa||AR|70
Ikire||NG|3
Jiexiu||CN|0
La Ceiba|Atlántida Department|HN|143
Tilburg||NL|142
Ba Dinh||VN|18
Murwāra||IN|6
Moshi||TZ|29
Kanchipuram||IN|6
Sousse||TN|158
Tuluá||CO|21
Soyo||AO|51
Sóc Trăng||VN|4
Kankan||GN|78
Shakhty||RU|9
Mbarara||UG|86
Luziânia||BR|7
Olongapo||PH|44
Ibarra||EC|49
Banja Luka||BA|157
Neyshābūr||IR|24
Sāveh||IR|24
Wuxue||CN|0
Chí Linh||VN|4
Campeche||MX|115
Quận Ba||VN|4
Singrauli||IN|6
Mirzāpur||IN|6
Oviedo||ES|42
Bandar Seri Alam||MY|101
Sorong||ID|205
Messina||IT|62
Dehiwala-Mount Lavinia||LK|167
Kropyvnytskyi||UA|46
Kharagpur||IN|6
Kabinda||CD|63
Jacobabad||PK|5
Tunduma||TZ|29
Binangonan||PH|44
Oberhausen||DE|41
Chon Buri||TH|18
Santa Luzia||BR|7
Prokop’yevsk||RU|182
Samambaia||BR|7
Erfurt||DE|41
Esmeraldas||EC|49
Terrassa||ES|42
Barking||GB|15
Wuhai||CN|0
Valparaíso de Goiás||BR|7
Khuzdar||PK|5
Koutiala||ML|35
Eluru||IN|6
San Pedro de Macorís||DO|66
Galaţi||RO|81
Badalona||ES|42
Mokotów||PL|84
Taiping||MY|101
Yintai||CN|0
Yamuna Nagar||IN|6
Cabo de Santo Agostinho||BR|87
Buenavista||MX|8
Gilgit||PK|5
Rybinsk||RU|9
Santa Rosa||PH|44
Sobral||BR|58
Trondheim||NO|127
Raurkela Industrial Township||IN|6
Porlamar||VE|45
San Bernardino||US|38
Ciudad Acuña||MX|179
Oulu||FI|165
Bidar||IN|6
Lutsk||UA|46
San Cristóbal de las Casas||MX|115
Zelenograd||RU|9
Archway||GB|15
Wangsa Maju||MY|101
Salt Lake City||US|156
Biysk||RU|171
Novi Sad||RS|111
Jiutepec||MX|8
Longgang||CN|0
Monclova||MX|123
Tân An||VN|4
Ma On Shan||HK|22
Commonwealth||PH|44
Huntsville||US|53
Ziguinchor||SN|54
Passo Fundo||BR|7
Kŭlob||TJ|160
Citeureup||ID|17
Sa Dec||VN|4
Kure||JP|12
Shagamu||NG|3
Linz||AT|85
Khouribga||MA|40
Yingtan||CN|0
Des Moines||US|53
Çiğli||TR|2
Marcory||CI|25
Gojra||PK|5
Cartagena||ES|42
Quevedo||EC|49
Oakville||CA|48
Pasuruan||ID|17
Naz̧arābād||IR|24
Munger||IN|6
Xilin Hot||CN|0
Jerez de la Frontera||ES|42
El Jadida||MA|40
Zitong||CN|0
Loa Janan||ID|99
Târgu Mureş||RO|81
Fontana||US|38
Rancagua||CL|30
Zhubei||TW|19
Mallawī||EG|13
Cape Coast||GH|56
Bukit Mertajam||MY|101
Lipa City||PH|44
Lanús||AR|47
Lübeck||DE|41
Chāndpur||BD|10
Luojiang||CN|0
Sepang||MY|101
Cobán||GT|133
Maricá||BR|7
Cao Lãnh||VN|4
Isesaki||JP|12
Sabadell||ES|42
Nandyāl||IN|6
Santa Cruz de Tenerife||ES|210
Panchkula||IN|6
Modesto||US|38
Panabo||PH|44
Lijiang||CN|0
Konibodom||TJ|160
Hailar||CN|0
Kabankalan||PH|44
Burhānpur||IN|6
Abha||SA|31
Ternate||ID|205
Burgas||BG|121
Pskov||RU|9
Morvi||IN|6
Daliang||CN|0
Quilicura||CL|30
Beni Mellal||MA|40
Ashuganj City||BD|10
Sidi Bel Abbes||DZ|60
Arroyo Naranjo||CU|68
Kostanay||KZ|235
Richmond||CA|164
Rochester|New York|US|16
Banjar||ID|17
Novi Beograd||RS|111
Kanggye||KP|43
Chungju||KR|11
Anand||IN|6
São Leopoldo||BR|7
Bade||TW|19
Oruro||BO|72
Bachuan||CN|0
La Romana||DO|66
Araçatuba||BR|7
Shashamane||ET|37
Hangu||CN|0
Ongole||IN|6
Pamplona||ES|42
Gangneung||KR|11
Portsmouth||GB|15
Gandajika||CD|63
Gunan||CN|0
Phan Rang-Tháp Chàm||VN|4
Ciputat||ID|17
Arlington|Virginia|US|16
Bishoftu||ET|37
Nishi-Tokyo-shi||JP|12
Changam-ch’on||KP|43
Bila Tserkva||UA|46
Oxnard||US|38
Ciampea||ID|17
Hurghada||EG|13
Móstoles||ES|42
Columbus|Georgia|US|16
Dosquebradas||CO|21
Toledo||PH|44
Turku||FI|165
Worcester||US|16
Pagadian||PH|44
San Felipe||VE|45
Dinajpur||BD|10
Hosapete||IN|6
Việt Yên||VN|4
Ifakara||TZ|29
Sumbe||AO|51
Ségou||ML|35
Kon Tum||VN|4
Latacunga||EC|49
Nāngloi Jāt||IN|6
Kishiwada||JP|12
Yunjinghong||CN|0
Mdantsane||ZA|14
Bobruysk||BY|82
Gorontalo||ID|99
Qā’em Shahr||IR|24
Shikarpur||PK|5
Gongheyong||CN|0
Dhangaḍhi̇̄||NP|102
Nanchuan||CN|0
Córdoba||MX|8
Bishan||CN|0
Biskra||DZ|60
Xizhi||TW|19
Yanghang||CN|0
Gaoping||CN|0
Trieste||IT|62
Mpanda||TZ|29
Moreno Valley||US|38
Secunderabad||IN|6
Punggol||SG|27
Sodo||ET|37
Nossa Senhora do Socorro||BR|128
Zliten||LY|109
Padua||IT|62
Karnaphuli||BD|10
Las Tunas||CU|68
Matsue||JP|12
Bayamón||PR|203
Gimpo-si||KR|11
Lauro de Freitas||BR|52
Deoghar||IN|6
Fianarantsoa||MG|104
Atsiaman||GH|56
Bandundu Province||CD|1
Osmaniye||TR|2
Bābol||IR|24
Cabo San Lucas||MX|150
Little Rock||US|53
Çorlu||TR|2
Madiun||ID|17
Iringa||TZ|29
Debrecen||HU|83
Chāpra||IN|6
Motijheel||BD|10
Barishal||BD|10
Richmond Hill||CA|48
Fayetteville||US|16
Al Khums||LY|109
Huntington Beach||US|38
Koronadal||PH|44
Geneva||CH|204
Tallahassee||US|16
Swindon||GB|15
Njeru||UG|86
Rengasdengklok||ID|17
Rio Claro||BR|7
Cajamarca||PE|20
Townsville||AU|50
Thanh Khê||VN|4
La Pintana||CL|30
Daşoguz||TM|129
Yonkers||US|16
Nawābganj||BD|10
Glendale|California|US|38
Dadu||PK|5
Arba Minch||ET|37
Petropavl||KZ|75
Lhokseumawe||ID|17
Cypress||US|53
Khandwa||IN|6
Aurora|Illinois|US|53
Puri||IN|6
Morena||IN|6
Nicosia||CY|236
Brescia||IT|62
Nasimshahr||IR|24
Ugep||NG|3
Kamina||CD|63
Yanbu||SA|31
Nagareyama||JP|12
Charleroi||BE|131
Lạng Sơn||VN|18
Talhar||PK|5
Nyingchi||CN|0
Yuen Long San Hui||HK|22
Yuen Long||HK|22
Sumedang||ID|17
Gyānpur||IN|6
Az Zāwīyah||LY|109
Salé Al Jadida||MA|40
Bandar Utama||MY|101
Bukit Jalil||MY|101
Chakwama||NG|3
Qadirpur Ran||PK|5
Dajal||PK|5
El Dibir||SO|55
Beiliu||CN|0
Sirjan||IR|24
Iquique||CL|30
Thuận Thanh||VN|18
Balakovo||RU|145
Armavir||RU|9
Jaraguá do Sul||BR|7
Yachiyo||JP|12
Saidpur||BD|10
Quận Bốn||VN|4
Arīsh||EG|13
Rawang||MY|101
Dudley||GB|15
Mushin||NG|3
Yuzhno-Sakhalinsk||RU|237
Hagen||DE|41
Salatiga||ID|17
Rio Grande||BR|7
Guacara||VE|45
Khūy||IR|24
Gliwice||PL|84
Changji||CN|0
Kodaira||JP|12
Plano Piloto||BR|7
Amarillo||US|53
Bulandshahr||IN|6
Lusail||QA|216
Aberdeen||GB|15
Taranto||IT|62
Capiatá||PY|98
Zango||AO|51
Duyun||CN|0
Naivasha||KE|34
Kaiyuan|Yunnan|CN|0
Cachoeiro de Itapemirim||BR|7
Rzeszów||PL|84
Lengshuijiang||CN|0
Rostock||DE|41
Parma||IT|62
Sibu||MY|193
Arnavutköy||TR|2
Itami||JP|12
Mentougou||CN|0
Bhind||IN|6
Akron||US|16
Talca||CL|30
Kassel||DE|41
Ciudad Madero||MX|123
Sawangan||ID|17
Gemena||CD|1
Bhālswa Jahangirpur||IN|6
Lushui||CN|0
Bīrjand||IR|24
Toruń||PL|84
Almería||ES|42
Jijiang||CN|0
Ahmadpur East||PK|5
Huánuco||PE|20
Higashihiroshima||JP|12
İzmit||TR|2
Reims||FR|69
Hanfeng||CN|0
Vancouver||US|38
Birmingham||US|53
Itabuna||BR|52
Laayoune||EH|238
Khammam||IN|6
Middelburg||ZA|14
Icheon-si||KR|11
Khirdalan||AZ|61
Phra Pradaeng||TH|18
Moundou||TD|103
Sambhal||IN|6
Bhiwāni||IN|6
Engels||RU|145
Ciudad Lázaro Cárdenas||MX|8
Mocuba||MZ|113
Hetauda||NP|102
Durrës||AL|202
Fengcheng|Liaoning|CN|0
Suzuka||JP|12
Hub||PK|5
La Plata||AR|47
Janakpur||NP|102
Panvel||IN|6
Peicheng||CN|0
Maharagama||LK|167
Montgomery||US|53
Liège||BE|131
Kumagaya||JP|12
Guri-si||KR|11
Ambāla||IN|6
Grand Rapids||US|168
Prato||IT|62
Kumarapalayam||IN|6
Butwāl||NP|102
Dhirkot||PK|5
Kayes||ML|35
Bontang||ID|99
Kafr ash Shaykh||EG|13
Tébessa||DZ|60
Kuala Kubu Baharu||MY|101
Karuri|Kiambu County|KE|34
Karuri|Murang'A|KE|34
Manéah||GN|78
Severodvinsk||RU|9
Matuga||KE|34
Düzce||TR|2
Nnewi||NG|3
Yamaguchi||JP|12
Alcalá de Henares||ES|42
Başakşehir||TR|2
Ezhou||CN|0
Zhengding||CN|0
Būkān||IR|24
Braga||PT|190
Garhi Khairo||PK|5
Luanshya||ZM|65
Padalarang||ID|17
Bang Khae||TH|18
Bago City||PH|44
Yongchuan||CN|0
Uji||JP|12
Machilīpatnam||IN|6
Hepu||CN|0
Aihui||CN|0
Hyesan||KP|43
Bayamo||CU|68
Kielce||PL|84
Pār Naogaon||BD|10
Fuding||CN|0
Castanhal||BR|96
Zabrze||PL|84
Hamilton||NZ|91
Bojnūrd||IR|24
Surulere||NG|3
Humen||CN|0
H̱olon||IL|135
Benfica||AO|51
Hat Yai||TH|18
Haicheng||CN|0
Curug||ID|17
Barrancabermeja||CO|21
Zlatoust||RU|97
Mukono||UG|86
Angren||UZ|74
Ciudad del Carmen||MX|115
Khairpur Mir’s||PK|5
Khujand||TJ|160
Peoria|Arizona|US|88
Ashaiman||GH|56
Tanjungbalai||ID|17
Providence||US|16
Mahesāna||IN|6
Knoxville||US|16
Rangel||AO|51
Fuenlabrada||ES|42
Hino||JP|12
Jhelum||PK|5
Mahbūbnagar||IN|6
Beipiao||CN|0
Pak Kret||TH|18
Cẩm Phả||VN|18
Al Fallūjah||IQ|23
Jinshanlu||CN|0
Ise-Ekiti||NG|3
Nova Friburgo||BR|7
Guarapuava||BR|7
Kofu||JP|12
Numazu||JP|12
Santa Bárbara d'Oeste||BR|7
Jōetsu||JP|12
Planaltina|Federal District|BR|7
Sunrise Manor||US|38
Sambalpur||IN|6
Syzran||RU|119
Danshui||TW|19
Bytom||PL|84
Mwene-Ditu||CD|63
Ilhéus||BR|52
Panalanoy||PH|44
Guixi||CN|0
Odawara||JP|12
Labuan Bajo||ID|99
Anjō||JP|12
George||ZA|14
Tottori-shi||JP|12
Leganés||ES|42
Acarigua||VE|45
Hosa’ina||ET|37
Sai Mai||TH|18
Yawnghwe||MM|32
Mabalacat City||PH|44
Riohacha||CO|21
Laizhou||CN|0
Pilsen||CZ|118
Grand Prairie||US|53
Sorsogon||PH|44
Ait Melloul||MA|40
Sutton||GB|15
Shreveport||US|53
Choa Chu Kang New Town||SG|27
Getafe||ES|42
Quận Năm||VN|4
Bhusawal||IN|6
Alvorada||BR|7
Chilpancingo||MX|8
Pinar del Río||CU|68
Huixing||CN|0
Kırıkkale||TR|2
Burlington||CA|48
Pābna||BD|10
Brownsville||US|53
Changyuan||CN|0
Cienfuegos||CU|68
Beersheba||IL|135
Dixinn||GN|78
El Oued||DZ|60
Overland Park||US|53
Raebareli||IN|6
Shangri-La||CN|0
Newport News||US|16
Yangcheng||CN|0
Mopti||ML|35
Khuraybat as Sūq||JO|110
Zawiya||LY|109
Zamora de Hidalgo||MX|8
Haridwar||IN|6
Ad-Damazin||SD|76
Dunhuang||CN|0
Jing’an||CN|0
Le Havre||FR|69
Phusro||IN|6
Donostia / San Sebastián||ES|42
Poza Rica de Hidalgo||MX|8
Bilbeis||EG|13
Roxas City||PH|44
Paris 20 Ménilmontant||FR|69
Kütahya||TR|2
Palopo||ID|99
Potsdam||DE|41
Modena||IT|62
Bolu||TR|2
Sopāra||IN|6
Toyokawa||JP|12
Adoni||IN|6
Izumi||JP|12
Santa Anita - Los Ficus||PE|20
Paltan||BD|10
Al Qāmishlī||SY|71
Abakan||RU|126
Pemalang||ID|17
Breda||NL|142
Langsa||ID|17
Vĩnh Châu||VN|4
Baishan||CN|0
Sūjāngarh||IN|6
Linhares||BR|7
Castelló de la Plana||ES|42
Tachikawa||JP|12
Cergy-Pontoise||FR|69
Unaizah||SA|31
Mobile||US|53
St Helens||GB|15
Fort Lauderdale||US|16
Lembang||ID|17
Paris 18 Buttes-Montmartre||FR|69
Oradea||RO|81
Araguaína||BR|220
Saarbrücken||DE|41
Bunda||TZ|29
Skikda||DZ|60
Tirmiz||UZ|178
Singosari||ID|17
Porto Seguro||BR|52
Cúa||VE|45
Sirsa||IN|6
Kamensk-Ural’skiy||RU|97
Reggio Calabria||IT|62
Dinapur Nizamat||IN|6
Santa Clarita||US|38
Carletonville||ZA|14
Dubréka||GN|78
Metro||ID|17
Banhā||EG|13
Bahraigh||IN|6
Ash Shaţrah||IQ|23
Tsing Yi Town||HK|22
Monywa||MM|32
Dessalines||HT|114
Mwala||KE|34
Kāraikkudi||IN|6
Araure||VE|45
Barra Mansa||BR|7
Sultan Pur Majra||IN|6
Zhenping||CN|0
Anda||CN|0
Paris 13 Gobelins||FR|69
Petropavlovsk-Kamchatsky||RU|239
Wādī as Sīr||JO|110
Fardīs||IR|24
Chattanooga||US|16
Guna||IN|6
Odense||DK|120
Sacaba||BO|72
Quetzaltenango||GT|133
Gongzhuling||CN|0
Chandannagar||IN|6
Baharampur||IN|6
Ploieşti||RO|81
Berazategui||AR|47
Shahuwadi||IN|6
Madanapalle||IN|6
Tangail||BD|10
Shulin||TW|19
Edirne||TR|2
Nepean||CA|48
Pingwu County||CN|0
Kyaukpyu||MM|32
Phúc Yên||VN|18
Shivpuri||IN|6
Yangju||KR|11
Praga Południe||PL|84
Kasama||ZM|65
Surendranagar||IN|6
Obuase||GH|56
Ibirité||BR|7
Legaspi||PH|44
Phú Quốc||VN|4
Podolsk||RU|9
Purwakarta||ID|17
Jizzax||UZ|178
Ferraz de Vasconcelos||BR|7
Ila Orangun||NG|3
Thị Trấn Đại Từ||VN|4
Neyveli||IN|6
Angra dos Reis||BR|7
Qianjiang|Hubei|CN|0
Hamm||DE|41
Si Racha||TH|18
Tiaret||DZ|60
La Rioja||AR|240
Silchar||IN|6
Amadora||PT|190
Cuautitlán||MX|8
Ipswich||GB|15
Toliara||MG|104
Paris 19 Buttes-Chaumont||FR|69
Saki||NG|3
Chlef||DZ|60
Fontanar||CU|68
Seogwipo||KR|11
Concepcion||PH|44
Spring Valley||US|38
Livingstone||ZM|65
Potchefstroom||ZA|14
Santa Rosa||US|38
Sambizanga||AO|51
Proddatūr||IN|6
Sittwe||MM|32
Dundo||AO|51
Basel||CH|204
Meiktila||MM|32
Gulu||UG|86
Nijmegen||NL|142
Idkū||EG|13
Uppsala||SE|94
Hugli||IN|6
Hashtsāl||IN|6
Bragança Paulista||BR|7
Bet Shemesh||IL|135
Teresópolis||BR|7
San Luis Río Colorado||MX|149
Santa Ana||SV|188
Eugene||US|38
Nador||MA|40
Al Muharraq||BH|241
Bielsko-Biala||PL|84
Marsá Maţrūḩ||EG|13
Almere Stad||NL|142
Burgos||ES|42
Gijang||KR|11
Lander||VE|45
Saint-Étienne||FR|69
Amroha||IN|6
Narashino||JP|12
Béjaïa||DZ|60
Zhenzhou||CN|0
Tempe||US|88
Xindi||CN|0
Oceanside||US|38
Fengcheng|Chongqing|CN|0
Salem||US|38
Wigan||GB|15
Garden Grove||US|38
Karaman||TR|2
Oshawa||CA|48
Siverek||TR|2
Rancho Cucamonga||US|38
Cape Coral||US|16
Tân Châu||VN|4
Teluknaga||ID|17
Jiutai||CN|0
Chhindwāra||IN|6
Itu||BR|7
Senador Canedo||BR|7
Khānaqīn||IQ|23
Naga|Bicol Region|PH|44
Tomakomai||JP|12
Tambaram||IN|6
San Miguel de Allende||MX|8
Cianjur||ID|17
Pamulang||ID|17
Hitachi||JP|12
Timon||BR|58
Bhetia||IN|6
Pathānkot||IN|6
Tando Adam||PK|5
Badlapur||IN|6
Cikupa||ID|17
Puerto Cabello||VE|45
Sakura||JP|12
Ube||JP|12
Daule||EC|49
Bayjī||IQ|23
Cuddalore||IN|6
Santander||ES|42
Tlemcen||DZ|60
Shimla||IN|6
Shāhīn Shahr||IR|24
Croydon||GB|15
Myeik||MM|32
Khān Yūnis||PS|206
Dharān||NP|102
Mülheim||DE|41
Albacete||ES|42
Bata||GQ|242
Kamakura||JP|12
Chicoloapan de Juárez||MX|8
Gadag-Betageri||IN|6
Licheng||CN|0
Izumo||JP|12
São Caetano do Sul||BR|7
Pindamonhangaba||BR|7
Gadag||IN|6
Ongata Rongai||KE|34
Tunja||CO|21
Lages||BR|7
Quillacollo||BO|72
Alcorcón||ES|42
Gisenyi||RW|124
Poços de Caldas||BR|7
Isparta||TR|2
Warrington||GB|15
Klaipėda||LT|186
Ramat Gan||IL|135
Walsall||GB|15
Herne||DE|41
Mansfield||GB|15
Reggio nell'Emilia||IT|62
Barreiras||BR|52
Kēng Tung||MM|32
Sioux Falls||US|53
Prizren||XK|111
Dongling||CN|0
Ungaran||ID|17
Urayasu||JP|12
Long Khánh||VN|4
Dagupan||PH|44
Ontario||US|38
Watthana||TH|18
Verāval||IN|6
Navsari||IN|6
Imabari||JP|12
Mansa||ZM|65
Fort Collins||US|156
Bảo Lộc||VN|4
Kulim||MY|101
Oshodi||NG|3
Bahadurgarh||IN|6
Haldia||IN|6
Temirtau||KZ|75
Parnaíba||BR|58
Carolina||PR|203
Rāiganj||IN|6
Malāyer||IR|24
Springfield|Missouri|US|53
Sunderland||GB|15
Takaoka||JP|12
Baranovichi||BY|82
Malda||IN|6
Guadalupe|Zacatecas|MX|8
Nishio||JP|12
San Luis||AR|243
Ouargla||DZ|60
Olsztyn||PL|84
Kipushi||CD|63
Yuen Long Kau Hui||HK|22
Jaunpur||IN|6
Khlong Sam Wa||TH|18
Chūō||JP|12
Mufulira||ZM|65
Deoli||IN|6
Jaffna||LK|167
Arad||RO|81
Chetumal||MX|140
Bharūch||IN|6
Gurúè||MZ|113
San Miguel||AR|47
Hirosaki||JP|12
Chalco de Díaz Covarrubias||MX|8
Toulon||FR|69
Hoshiārpur||IN|6
Calabozo||VE|45
Jabālyā||PS|206
Cuauhtémoc|Chihuahua|MX|137
Araraquara||BR|7
Yopal||CO|21
Ituzaingó||AR|70
Piranshahr||IR|24
Mahābād||IR|24
Florencia||CO|21
Tây Hồ||VN|18
Moratuwa||LK|167
Angers||FR|69
Ilford||GB|15
Hasilpur||PK|5
Rio das Ostras||BR|7
Pátra||GR|162
Đồng Xoài||VN|4
Jamālpur||BD|10
Kushiro||JP|12
Berezniki||RU|97
Awka||NG|3
Volgodonsk||RU|9
Oyama||JP|12
Ijero-Ekiti||NG|3
Jīnd||IN|6
Miass||RU|97
Tuguegarao||PH|44
Carúpano||VE|45
Kumbakonam||IN|6
Plumbon||ID|17
Darmstadt||DE|41
Mary||TM|129
Novocherkassk||RU|9
Elk Grove||US|38
Reẖovot||IL|135
Ashkelon||IL|135
Mohali||IN|6
Sampit||ID|159
Clarksville||US|53
Wan Chai||HK|22
Linköping||SE|94
Iwata||JP|12
Kamalia||PK|5
Pembroke Pines||US|16
Maicao||CO|21
Obihiro||JP|12
Fatehpur||IN|6
Osnabrück||DE|41
Calama||CL|30
Nepalgunj||NP|102
Comitán||MX|115
Ocumare del Tuy||VE|45
Niiza||JP|12
Greater Sudbury||CA|48
Khobar||SA|31
Songcheng||CN|0
Bang Khun Thian||TH|18
Murfreesboro||US|53
Bushehr||IR|24
Dar Bouazza||MA|40
Tonk||IN|6
Saqqez||IR|24
Béchar||DZ|60
Tam Kỳ||VN|4
Gölbaşı||TR|2
Francisco Morato||BR|7
Bima||ID|99
Mu-se||MM|32
Udupi||IN|6
Shahrud||IR|24
Banjaran||ID|17
Thenali||IN|6
Mthatha||ZA|14
Hengshan||CN|0
Slough||GB|15
Bocoio||AO|51
Port Saint Lucie||US|16
Sītāpur||IN|6
Zenica||BA|157
Solingen||DE|41
Itapetininga||BR|7
Ðông Hà||VN|18
Corona||US|38
Ḩawallī||KW|169
Musoma||TZ|29
Inisa||NG|3
Nazran||RU|9
Ilagan||PH|44
Port-Gentil||GA|144
Bhadrāvati||IN|6
Santana de Parnaíba||BR|7
Hadano||JP|12
Piraeus||GR|162
Vapi||IN|6
Bournemouth||GB|15
Sidon||LB|80
Caxias||BR|58
‘Ibrī||OM|152
Jomvu||KE|34
Garissa||KE|34
Moga||IN|6
Peterborough||GB|15
Piedecuesta||CO|21
Tongzhou||CN|0
Ludwigshafen am Rhein||DE|41
Lat Krabang||TH|18
Şalālah||OM|152
Büyükçekmece||TR|2
Rāj-Nāndgaon||IN|6
Aydın||TR|2
Envigado||CO|21
Itapecerica da Serra||BR|7
Al-Junaynah||SD|76
Anbu||CN|0
McKinney||US|53
Mostaganem||DZ|60
Chirchiq||UZ|74
Bandar-e Māhshahr||IR|24
Leverkusen||DE|41
Pandi||PH|44
Capas||PH|44
Ning’er||CN|0
Haarlem||NL|142
Arnhem||NL|142
Nkongsamba||CM|105
El Vigía||VE|45
Araucária||BR|7
Robertsonpet||IN|6
Kitale||KE|34
Suleja||NG|3
Pouso Alegre||BR|7
Taza||MA|40
Oxford||GB|15
Al Maţarīyah||EG|13
Kunduz||AF|33
Fengcheng|Jiangsu|CN|0
Trảng Bàng||VN|4
Unnāo||IN|6
N'dalatando||AO|51
Budaun||IN|6
Ōgaki||JP|12
Newport||GB|15
Coquimbo||CL|30
Baubau||ID|99
Đưc Trọng||VN|4
Blitar||ID|17
Alagoinhas||BR|52
KwaDukuza||ZA|14
Miyakonojō||JP|12
Madhyamgram||IN|6
Lancaster||US|38
Rubtsovsk||RU|171
Tacheng||CN|0
Kindia||GN|78
Tauranga||NZ|91
Kalemie||CD|63
Chatuchak||TH|18
San Juan de los Morros||VE|45
Sayama||JP|12
Sullana||PE|20
's-Hertogenbosch||NL|142
Szeged||HU|83
Malakal||SS|197
Chittoor||IN|6
Toledo||BR|7
Salamanca||MX|8
Ban Khlong Prawet||TH|18
La Gi||VN|4
Anderlecht||BE|131
Mytishchi||RU|9
Delegación Cuajimalpa de Morelos||MX|8
Hebron||PS|244
Camaragibe||BR|87
Mogi Guaçu||BR|7
Mejicanos||SV|188
Trà Vinh||VN|4
Parepare||ID|99
Jāmuria||IN|6
Koudougou||BF|57
Taunggyi||MM|32
Dhamār||YE|77
Ash Sharqāt||IQ|23
Uzhhorod||UA|46
Dijon||FR|69
Salavat||RU|97
Ede||NG|3
Sukrah||TN|158
Manzanillo||MX|8
Jalapa||GT|133
Paech’ŏn-ŭp||KP|43
Cary||US|16
Tahoua||NE|107
Alexandria||US|16
Tuxtepec||MX|8
Puthia||BD|10
Paris 16 Passy||FR|69
Zhicheng||CN|0
Ang Mo Kio New Town||SG|27
Limuru||KE|34
San Miguel del Padrón||CU|68
Tarija||BO|72
Patos de Minas||BR|7
Oldenburg||DE|41
Paris 17 Batignolles-Monceau||FR|69
Matsusaka||JP|12
Catamarca||AR|245
Tochigi||JP|12
Bordj Bou Arreridj||DZ|60
Dīla||ET|37
Jaigaon||IN|6
Atibaia||BR|7
Batāla||IN|6
Grenoble||FR|69
Sāmarrā’||IQ|23
Tempe Junction||US|88
Palmdale||US|38
George Town||MY|101
El Achir||DZ|60
Hayward||US|38
Orai||IN|6
Thốt Nốt||VN|4
Gweru||ZW|92
Abaetetuba||BR|96
Panguíla||AO|51
Chom Thong||TH|18
Sunggal||ID|17
Salzburg||AT|85
Diourbel||SN|54
Ueda||JP|12
Aberdeen||HK|22
Salinas||US|38
Cuautla||MX|8
Perbaungan||ID|17
Nong Chok||TH|18
Ussuriysk||RU|176
Arif Wala||PK|5
Nanpiao||CN|0
Livorno||IT|62
Río Cuarto||AR|70
Harar||ET|37
Tiraspol||MD|170
Enfield Town||GB|15
Westonaria||ZA|14
Lizhi||CN|0
Hitachi-Naka||JP|12
Saharsa||IN|6
Qalyub||EG|13
Escuintla||GT|133
Marbella||ES|42
Ereğli||TR|2
Batu Pahat||MY|101
Sitiawan||MY|101
Mariveles||PH|44
San Pablo de las Salinas||MX|8
Lampang||TH|18
York||GB|15
Bạc Liêu||VN|4
Juja||KE|34
Nek’emtē||ET|37
Örebro||SE|94
Al Miqdādīyah||IQ|23
Katsuta||JP|12
Malabo||GQ|242
Vidisha||IN|6
Tuy Hòa||VN|4
Yizhou||CN|0
Xinqiao||CN|0
Sunnyvale||US|38
Tema||GH|56
Yichun|Heilongjiang|CN|0
Đức Phổ||VN|4
San Martin Texmelucan de Labastida||MX|8
Ar Ramthā||JO|110
Hanumāngarh||IN|6
Zemun||RS|111
Telford||GB|15
Kisi||NG|3
Nilópolis||BR|7
Villa Canales||GT|133
Guyong||PH|44
Settat||MA|40
Brusque||BR|7
Paço do Lumiar||BR|58
Jampur||PK|5
Port Louis||MU|246
Kawanishi||JP|12
Thānesar||IN|6
Kajansi||UG|86
Al Ḩawāmidīyah||EG|13
Hassan||IN|6
Lianghu||CN|0
Kishangarh||IN|6
Birendranagar||NP|102
Dalūpura||IN|6
Guangshui||CN|0
Saint-Denis||RE|247
Brăila||RO|81
Lyubertsy||RU|9
Bumba||CD|1
Rudrapur||IN|6
La Serena||CL|30
Miskolc||HU|83
Abū Kabīr||EG|13
Fu’an||CN|0
Kitengela||KE|34
Frisco||US|53
Zhaodong||CN|0
Wujiaqu||CN|36
Shomolu||NG|3
Janzūr||LY|109
Xai-Xai||MZ|113
Springfield|Massachusetts|US|16
Nalgonda||IN|6
Katabi||UG|86
Gwangyang||KR|11
Kovrov||RU|9
Viranşehir||TR|2
Noda||JP|12
San Cristóbal||DO|66
East Chattanooga||US|16
Limassol||CY|236
Kariya||JP|12
Pasadena|Texas|US|53
Mīt Ghamr||EG|13
Sanshui||CN|0
Jackson||US|53
Enschede||NL|142
Boshan||CN|0
Hazāribāgh||IN|6
Yangchun||CN|0
Souk Ahras||DZ|60
Musanze||RW|124
Medinīpur||IN|6
Andong||KR|11
Bālurghāt||IN|6
Pomona||US|38
Valle de La Pascua||VE|45
Chincha Alta||PE|20
Cairns||AU|50
Fyzābād||IN|6
Thị Trấn Thuận Châu||VN|4
Dinapore||IN|6
Dingzhou||CN|0
Kansas City|Kansas|US|53
As Samawah||IQ|23
Porbandar||IN|6
Sinp’o||KP|43
Pengpu||CN|0
Wazirabad||PK|5
Lakewood||US|156
Baqubah||IQ|23
Sumayl||IQ|23
Simele||IQ|23
Neuss||DE|41
Chenghua||CN|0
Songnim-ni||KP|43
Bānda||IN|6
Cần Giuộc||VN|4
Longfeng||CN|0
Beining||CN|0
Gonbad-e Kāvūs||IR|24
Etwatwa||ZA|14
Higashimurayama||JP|12
Garanhuns||BR|87
Hindupur||IN|6
Stavanger||NO|127
Bintulu||MY|193
Poole||GB|15
Akhmīm||EG|13
Kohat||PK|5
Regensburg||DE|41
Layyah||PK|5
Girga||EG|13
Koforidua||GH|56
Logroño||ES|42
Beāwar||IN|6
Shujaabad||PK|5
Escondido||US|38
Ṣuwayliḥ||JO|110
Erzincan||TR|2
Kırşehir||TR|2
La Laguna||ES|210
Kokshetau||KZ|75
Eminabad||PK|5
Anantnag||IN|6
Kukichūō||JP|12
Badajoz||ES|42
Serilingampalle||IN|6
Talcahuano||CL|30
Chillán||CL|30
Jaranwala||PK|5
Kỳ Anh||VN|18
Nong Khaem||TH|18
Piedras Negras||MX|179
Kızıltepe||TR|2
Musashino||JP|12
Paranaguá||BR|7
Balashikha||RU|9
Raigarh||IN|6
Gloucester||CA|48
Vryheid||ZA|14
Malkajgiri||IN|6
Gimcheon||KR|11
Bercham||MY|101
Setia Alam||MY|101
Bandar Tasik Puteri||MY|101
Tordher||PK|5
Dili||TL|248
Shāntipur||IN|6
Chishtian||PK|5
Playa del Carmen||MX|140
Santa Rita||BR|58
Split||HR|163
Ursynów||PL|84
Hollywood||US|16
Harunabad||PK|5
Shūnan||JP|12
Agadez||NE|107
Burnley||GB|15
Watampone||ID|99
Sabha||LY|109
Disūq||EG|13
Cagliari||IT|62
Harrow||GB|15
Berrechid||MA|40
Queimados||BR|7
Tambacounda||SN|54
Huddersfield||GB|15
Ārabī||ET|37
Kerch||UA|185
Saguenay||CA|48
Fazenda Rio Grande||BR|7
Komaki||JP|12
Marvdasht||IR|24
Melitopol||UA|46
Dunhua||CN|0
Bhuj||IN|6
Jyväskylä||FI|165
Yonago||JP|12
Ruqi||SO|55
Rimini||IT|62
Coquitlam||CA|164
Aḍ-Ḍawāḥy||EG|13
Arar||SA|31
Valencia||US|38
Moreno||AR|47
Tama||JP|12
Rockford||US|53
El Limón||VE|45
Nîmes||FR|69
Dundee||GB|15
Bārākpur||IN|6
Sujiatun||CN|0
Astanajapura||ID|17
Ciudad Delicias||MX|137
Siguiri||GN|78
Mbanza Kongo||AO|51
Kamsar||GN|78
East Hampton||US|16
Honggang||CN|0
Kiambu||KE|34
Clermont-Ferrand||FR|69
Joliet||US|53
Barrie||CA|48
Yima||CN|0
Bang Kapi||TH|18
Savannah||US|16
Paterson||US|16
Kolomna||RU|9
Hājīpur||IN|6
Rafsanjān||IR|24
Hòa Thành||VN|4
Mestre||IT|62
Bridgeport||US|16
Kragujevac||RS|111
Aktau||KZ|249
Nusantara||ID|99
Sasarām||IN|6
Iruma||JP|12
Renca||CL|30
Naperville||US|53
Manama||BH|241
Colima||MX|8
Bhimavaram||IN|6
Lárisa||GR|162
Nakhodka||RU|176
Debre Birhan||ET|37
Cacuaco||AO|51
Aix-en-Provence||FR|69
Cam Ranh||VN|4
Jalalpur Jattan||PK|5
Matanzas||CU|68
Beed||IN|6
Khasnahzān||IQ|23
Taozhou||CN|0
Saint-Quentin-en-Yvelines||FR|69
Bandar Bukit Raja||MY|101
Blackburn||GB|15
Rosemont–La Petite-Patrie||CA|48
Colina||CL|30
Burāri||IN|6
Ruda Śląska||PL|84
Nouadhibou||MR|116
Puerto Plata||DO|66
Urdaneta||PH|44
Krishnanagar||IN|6
Xinji||CN|0
Jutiapa||GT|133
Chitradurga||IN|6
Bueng Kum||TH|18
Cambridge||GB|15
Kampung Pasir Gudang Baru||MY|101
Kampung Sungai Glugur||MY|101
Dibrugarh||IN|6
Médéa||DZ|60
Taishan||CN|0
El Eulma||DZ|60
Pécs||HU|83
Giá Rai||VN|4
Abohar||IN|6
Tiruvannamalai||IN|6
Teixeira de Freitas||BR|52
Gainesville||US|16
Concordia||AR|70
Botucatu||BR|7
Fujieda||JP|12
Spanish Town||JM|136
Blackpool||GB|15
Urganch||UZ|178
Bukoba||TZ|29
Kaithal||IN|6
Ingombota||AO|51
Brest||FR|69
Basildon||GB|15
Franco da Rocha||BR|7
Salamanca||ES|42
Villeray–Saint-Michel–Parc-Extension||CA|48
Mesquite||US|53
Ashikaga||JP|12
Huyện Lâm Hà||VN|4
Acheng||CN|0
Kelowna||CA|164
Umarkot||PK|5
León||NI|134
Kakamigahara||JP|12
Le Mans||FR|69
Lodhran||PK|5
Campo Largo||BR|7
Trois-Rivières||CA|48
Hailin||CN|0
Tsuchiura||JP|12
Elektrostal’||RU|9
Balasore||IN|6
Yong’an||CN|0
Kampong Pasir Ris||SG|27
Huelva||ES|42
Navoiy||UZ|178
Syracuse||US|16
Pinetown||ZA|14
Kusatsu||JP|12
Nanjin||CN|0
Guelph||CA|48
Qianjiang|Chongqing|CN|0
Godhra||IN|6
Khemisset||MA|40
Çanakkale||TR|2
Torrance||US|38
Três Lagoas||BR|138
San Jose||PH|44
Ladysmith||ZA|14
Lévis||CA|48
Heidelberg||DE|41
Fresnillo||MX|8
Touggourt||DZ|60
Shillong||IN|6
Surprise||US|88
Norwich||GB|15
Tịnh Biên||VN|4
Moriguchi||JP|12
Amiens||FR|69
Cai Lậy||VN|4
Rewāri||IN|6
Basirhat City||IN|6
Aalborg||DK|120
La Trinidad||PH|44
Ghardaïa||DZ|60
Timika||ID|205
Pyatigorsk||RU|9
Teófilo Otoni||BR|7
Mbanza-Ngungu||CD|1
Mercier–Hochelaga-Maisonneuve||CA|48
Okinawa||JP|12
Middlesbrough||GB|15
Shahrisabz||UZ|178
Moro||PK|5
Ch’ŏngdan-ŭp||KP|43
Rybnik||PL|84
Saïda||DZ|60
Tuzla||BA|157
eMbalenhle||ZA|14
Trindade||BR|7
Khanpur||PK|5
Columbia|South Carolina|US|16
Inezgane||MA|40
Puerto Cortez||HN|143
Pasadena|California|US|38
Kāsipur||BD|10
Toowoomba||AU|50
Paderborn||DE|41
Misato, Saitama||JP|12
Chhatarpur||IN|6
Kimberley||ZA|14
Alto Hospicio||CL|30
Ciego de Ávila||CU|68
Samālūţ||EG|13
Jieshou||CN|0
Maykop||RU|9
Attock City||PK|5
Kisaran||ID|17
Mojokerto||ID|17
Facatativá||CO|21
Masai||MY|101
Punto Fijo||VE|45
Myingyan||MM|32
Kamālshahr||IR|24
Mandsaur||IN|6
Zheleznodorozhnyy||RU|9
Chas||IN|6
Jahrom||IR|24
Tours||FR|69
Pālanpur||IN|6
Bondoukou||CI|25
Chichicastenango||GT|133
Tarragona||ES|42
Cachoeirinha||BR|7
Tobruk||LY|109
Sinch’ŏn-ŭp||KP|43
Abbotsford||CA|164
Bolton||GB|15
Yushu|Qinghai|CN|0
Piteşti||RO|81
Potosí||BO|72
Limoges||FR|69
Salto||BR|7
Asaka||JP|12
Ghazni||AF|33
Orange||US|38
Wola||PL|84
Sanhe|Chongqing|CN|0
Īlām||IR|24
Shimotoda||JP|12
Comodoro Rivadavia||AR|245
Kampung Sungai Ara||MY|101
Fullerton||US|38
Killeen||US|53
Norilsk||RU|126
Lleida||ES|42
Coimbra||PT|190
Mtwara||TZ|29
Manjhand||PK|5
Beni||CD|63
Debre Mark’os||ET|37
Norzagaray||PH|44
Qeładizê||IQ|23
Nigel||ZA|14
Catacamas||HN|143
Buea||CM|105
Shuizhai||CN|0
Al’met’yevsk||RU|9
Motherwell||ZA|14
McAllen||US|53
Lakhīmpur||IN|6
Ishinomaki||JP|12
Mpumalanga||ZA|14
Mian Channun||PK|5
Ji Paraná||BR|183
Zaanstad||NL|142
Kabin Buri||TH|18
Kuwana||JP|12
Ayacucho||PE|20
Torbat-e Ḩeydarīyeh||IR|24
Shanhaiguan||CN|0
Chamartín||ES|42
Şaḩam||OM|152
Abéché||TD|103
Peristéri||GR|162
Amersfoort||NL|142
Darwin||AU|250
Jeongeup||KR|11
Bellevue||US|38
Korolev||RU|9
Valsād||IN|6
Shinyanga||TZ|29
Sollentuna||SE|94
Al Hindīyah||IQ|23
Yaizu||JP|12
Payakumbuh||ID|17
Damoh||IN|6
Āsela||ET|37
Haldwani||IN|6
Irewe||NG|3
Batang||ID|17
Gbongan||NG|3
Gama||BR|7
Siem Reap||KH|90
Anaco||VE|45
Purwodadi||ID|17
Koga||JP|12
Yuepu||CN|0
Hābra||IN|6
Sidoarjo||ID|17
Şabāḩ as Sālim||KW|169
Balneário Camboriú||BR|7
Lausanne||CH|204
Choloma||HN|143
Barcarena||BR|96
Kairouan||TN|158
Stockport||GB|15
Huadian||CN|0
Crato||BR|58
Kousséri||CM|105
Weru||ID|17
Al-'Ubūr||EG|13
Kolpino||RU|9
Itapipoca||BR|58
Conselheiro Lafaiete||BR|7
Sarh||TD|103
Gingoog||PH|44
San Juan del Río||MX|8
Sekondi-Takoradi||GH|56
Liuzhi||CN|0
Altamira||BR|211
Naga|Central Visayas|PH|44
Fuyu||CN|0
Wūdān||CN|0
Vespasiano||BR|7
Whitby||CA|48
Metairie||US|53
Chaohu||CN|0
Kolār||IN|6
Bizerte||TN|158
Táriba||VE|45
Ejigbo||NG|3
Santa Cruz do Sul||BR|7
Ksar El Kebir||MA|40
Paris 11 Popincourt||FR|69
Dabou||CI|25
Bukit Panjang New Town||SG|27
Paris 12 Reuilly||FR|69
Bertoua||CM|105
Jacmel||HT|114
Srikakulam||IN|6
Candelaria||PH|44
Araruama||BR|7
Vĩnh Long||VN|4
Praia||CV|251
Resende||BR|7
Liangping||CN|0
Kirdāsah||EG|13
Ponce||PR|203
Doilungdêqên||CN|0
Jieshi||CN|0
Hejiang||CN|0
Pasir Puteh||MY|101
Mandya||IN|6
Xiayang||CN|0
Bhisho||ZA|14
Subang||ID|17
Madhurampur Dehri||IN|6
Negombo||LK|167
Irákleion||GR|162
Hampton||US|16
Wuyishan||CN|0
Miramar||US|16
Jiagedaqi||CN|0
Bilqās||EG|13
Rangkasbitung||ID|17
Odintsovo||RU|9
Foggia||IT|62
Antsiranana||MG|104
Kānchrāpāra||IN|6
San Juan Sacatepéquez||GT|133
Minoh||JP|12
Funtua||NG|3
St. Catharines||CA|48
Dawei||MM|32
Igboho||NG|3
Gunungsitoli||ID|17
Apeldoorn||NL|142
Marīvān||IR|24
Phủ Lý||VN|18
Divo||CI|25
Huinong||CN|0
Ebina||JP|12
Larache||MA|40
Varginha||BR|7
Paris 14 Observatoire||FR|69
Būsh||EG|13
Mlolongo||KE|34
Guarapari||BR|7
Tương Mai||VN|18
San José del Cabo||MX|150
West Valley City||US|156
Kisarazu||JP|12
Gejiu||CN|0
Bacău||RO|81
Saaba||BF|57
Mingaladon||MM|32
Dimāpur||IN|6
Sasolburg||ZA|14
Cheras||MY|101
Tasek Glugor||MY|101
Osorno||CL|30
Araras||BR|7
Tumxuk||CN|0
Kushtia||BD|10
Pitalito||CO|21
Baliuag||PH|44
Hoàn Kiếm||VN|18
Isahaya||JP|12
San Juan|Calabarzon|PH|44
Dayton||US|16
Cẩm Phả Mines||VN|4
Petapa||GT|133
Māler Kotla||IN|6
Buguma||NG|3
Itaituba||BR|211
Shiqiao||CN|0
Pyay||MM|32
Rabak||SD|76
Tây Ninh||VN|4
Tyre||LB|80
Kutaisi||GE|106
Andīmeshk||IR|24
Siwān||IN|6
Madrid||CO|21
Angono||PH|44
Cartago||CO|21
Shahreẕā||IR|24
Hinthada||MM|32
Apucarana||BR|7
Cap-Haïtien||HT|114
Baturaja||ID|17
Inazawa||JP|12
Rodriguez||PH|44
Kalol||IN|6
Mīāndoāb||IR|24
São Mateus||BR|7
Laghouat||DZ|60
Nevinnomyssk||RU|9
San Mateo||PH|44
Ţahţā||EG|13
San Juan|National Capital Region|PH|44
Sibiu||RO|81
Olathe||US|53
El Geneina Fort||SD|76
Ikirun||NG|3
Shenglilu||CN|0
San Nicolás de los Arroyos||AR|47
Léogâne||HT|114
Adiwerna||ID|17
Cametá||BR|96
Al Qurnah||IQ|23
Abakaliki||NG|3
Vitória de Santo Antão||BR|87
Warren||US|168
Cizre||TR|2
Bānkura||IN|6
İnegol||TR|2
Ebetsu||JP|12
Anyama||CI|25
Jiawang||CN|0
Singaraja||ID|99
Pātan||IN|6
Würzburg||DE|41
Barysaw||BY|82
Đồng Hới||VN|18
Randfontein||ZA|14
Pervouralsk||RU|97
Gondā City||IN|6
Madīnat Ḩamad||BH|241
Ōme||JP|12
Sinnūris||EG|13
Votorantim||BR|7
Milagro||EC|49
Jaú||BR|7
Thandwe||MM|32
Thornton||US|156
Valdivia||CL|30
Olmaliq||UZ|74
Okrika||NG|3
High Wycombe||GB|15
Carrollton||US|53
Talisay|Central Visayas|PH|44
Gao||ML|35
Dhaulpur||IN|6
Tarime||TZ|29
Milton||CA|48
M'Sila||DZ|60
Narita||JP|12
Franceville||GA|144
Puqi||CN|0
Tondabayashichō||JP|12
Sandachō||JP|12
Gondiā||IN|6
Dunedin||NZ|91
Kislovodsk||RU|9
Kyauktan||MM|32
Schaerbeek||BE|131
Hoofddorp||NL|142
Machiques||VE|45
Palakkad||IN|6
Silifke||TR|2
Charleston||US|16
Langley||CA|164
Midland||US|53
Fujinomiya||JP|12
Mingala Tangnyunt||MM|32
Innsbruck||AT|85
Bragança||BR|96
Kingston||CA|48
Wugang||CN|0
Gloucester||GB|15
Kabal||PK|5
Waco||US|53
Zama||JP|12
Manokwari||ID|205
Valinhos||BR|7
Dimitrovgrad||RU|172
Zhalantun||CN|0
Bettiah||IN|6
Maijdi||BD|10
São Félix do Xingu||BR|96
San Pedro Garza García||MX|123
Sapucaia do Sul||BR|7
Kombolcha||ET|37
Muricay||PH|44
Sterling Heights||US|168
Surat Thani||TH|18
Fürth||DE|41
Ferrara||IT|62
Quận Đức Thịnh||VN|4
Isidro Casanova||AR|47
Ōmuta||JP|12
Villa Mercedes||CL|30
Fuji||CN|0
Palwal||IN|6
Bielany||PL|84
Dawukou||CN|0
Bulaon||PH|44
Garut||ID|17
Ajdabiya||LY|109
Abiko||JP|12
Kadoma||JP|12
Majie||CN|0
Bhakkar||PK|5
Kāshmar||IR|24
Jijel||DZ|60
Martapura||ID|99
Villeurbanne||FR|69
Hải Châu||VN|4
Limbe||CM|105
Rānīganj||IN|6
Hepo||CN|0
Iranshahr||IR|24
Soubré||CI|25
Onomichi||JP|12
Denton||US|53
Etah||IN|6
Pīlibhīt||IN|6
Shangzhi||CN|0
Lashio||MM|32
Novomoskovsk||RU|9
Matsubara||JP|12
Abengourou||CI|25
Al Bāb||SY|71
Shuangcheng||CN|0
Exeter||GB|15
Ho||GH|56
Narowal||PK|5
Lào Cai||VN|18
Al Ajaylat||LY|109
Udon Thani||TH|18
Baḥarkah||IQ|23
Bayan Lepas||MY|101
Rajapalayam||IN|6
Zipaquirá||CO|21
Jīroft||IR|24
Cedar Rapids||US|53
Dongyang||CN|0
Nantou||CN|0
Botad||IN|6
Nablus||PS|244
New Haven||US|16
Arcahaie||HT|114
Jiazi||CN|0
Foumban||CM|105
Roseville||US|38
Quilpué||CL|30
Rawson||AR|252
Sīdī Ḥusayn||TN|158
Kati||ML|35
Seri Kembangan||MY|101
Colchester||GB|15
Umeå||SE|94
Din Daeng||TH|18
Chaman||PK|5
Sennar||SD|76
Masaya||NI|134
Visalia||US|38
Nankana Sahib||PK|5
Caála||AO|51
Sonārgaon||BD|10
Dongxing||CN|0
Tottenham||GB|15
Aley||LB|80
San Martin||PE|20
Tychy||PL|84
Cambridge||CA|48
Mardin||TR|2
Pingxiang|Guangxi|CN|0
Zwolle||NL|142
Baidoa||SO|55
Sầm Sơn||VN|4
Santo António||CN|166
Lugazi||UG|86
Salford||GB|15
Mandi Bahauddin||PK|5
Tokat||TR|2
Ô Môn||VN|4
Gapan||PH|44
Deoria||IN|6
Bayambang||PH|44
Mianwali||PK|5
Bat Yam||IL|135
Coral Springs||US|16
Sherbrooke||CA|48
Al Bayḑā’||LY|109
Sabará||BR|7
Acilia-Castel Fusano-Ostia Antica||IT|62
Thousand Oaks||US|38
Columbia|Missouri|US|53
Colatina||BR|7
Győr||HU|83
Copiapó||CL|30
Kokubunji||JP|12
Quibdó||CO|21
Guelmim||MA|40
Charallave||VE|45
Shahr-e Kord||IR|24
Malambo||CO|21
Tatuí||BR|7
Iwakuni||JP|12
Leiyang||CN|0
Białołeka||PL|84
Cadiz||PH|44
Carnot||CF|148
Zacatecas||MX|8
Elizabeth||US|16
Daur||PK|5
Bingöl||TR|2
Sātkhira||BD|10
Parung||ID|17
Palo Negro||VE|45
Stamford||US|16
Idlib||SY|71
Moanda||CD|1
Sīnah||IQ|23
Ōsaki||JP|12
Magelang||ID|17
Concord||US|38
Leiria||PT|190
Puno||PE|20
Kamyshin||RU|132
Shuanglonghu||CN|0
Nimach||IN|6
Kafr ad Dawwār||EG|13
Águas Claras||BR|7
Novocheboksarsk||RU|9
Besançon||FR|69
Thành phố Sông Công||VN|4
Rosario||PH|44
Khardah||IN|6
Sakakah||SA|31
Khenifra||MA|40
Al Manāqil||SD|76
Rustavi||GE|106
Manzanillo||CU|68
Yavatmāl||IN|6
Hālīsahar||IN|6
Serpukhov||RU|9
Rionegro||CO|21
Shache||CN|0
Khanna||IN|6
Koidu||SL|151
Norman||US|53
Mosquera||CO|21
Bento Gonçalves||BR|7
Buôn Hồ||VN|4
Chũ||VN|18
Västerås||SE|94
Seto||JP|12
Titāgarh||IN|6
Newcastle under Lyme||GB|15
Opole||PL|84
Worcester||ZA|14
Elbląg||PL|84
Gaojing||CN|0
Sirajganj||BD|10
Jequié||BR|52
Płock||PL|84
Siguatepeque||HN|143
Wałbrzych||PL|84
Yevlakh||AZ|61
Al Manzalah||EG|13
Wau||SS|197
Songnan||CN|0
Athens||US|16
Amaigbo||NG|3
Chiang Mai||TH|18
Lafia||NG|3
Jiangyou||CN|0
Cikampek||ID|17
Tengyue||CN|0
Shajing||CN|0
Jinfeng||CN|0
Sancti Spíritus||CU|68
Mataró||ES|42
Barretos||BR|7
Kent||US|38
Pakokku||MM|32
Murom||RU|9
Daska||PK|5
Sertãozinho||BR|7
Hāthras||IN|6
Pulong Santa Cruz||PH|44
Klaten||ID|17
Khasavyurt||RU|9
Neftekamsk||RU|97
Simi Valley||US|38
Bayawan||PH|44
Shakargarh||PK|5
Jorhat||IN|6
La Victoria||VE|45
Pakpattan||PK|5
Jingzhi||CN|0
Danshui||CN|0
Solihull||GB|15
East Los Angeles||US|38
Lalitpur||IN|6
Jombang||ID|17
Maxixe||MZ|113
Nakhon Ratchasima||TH|18
Chinandega||NI|134
Al Jadīd||LY|109
Lambaré||PY|98
Iizuka||JP|12
Hua Hin||TH|18
San Carlos del Zulia||VE|45
Rafaḩ||PS|206
Ampang||MY|101
Guntakal||IN|6
Ālā'ĕr||CN|36
Santa Clara||US|38
Pithampur||IN|6
Paseh||ID|17
Mothīhāri||IN|6
Koganei||JP|12
Nossa Senhora de Fátima||CN|166
Topeka||US|53
Orléans||CA|48
Paek'ak||KP|43
Huicheng||CN|0
Puerto Ayacucho||VE|45
Gashua||NG|3
Les Cayes||HT|114
Salerno||IT|62
Savannakhet||LA|147
Munūf||EG|13
Watford||GB|15
Guará||BR|7
Giresun||TR|2
Xiazhen||CN|0
Chaeryŏng-ni||KP|43
Kastamonu||TR|2
Kanhangad||IN|6
‘Ajlūn||JO|110
Derince||TR|2
Sukawati||ID|99
Jagdalpur||IN|6
Kuopio||FI|165
Bang Sue||TH|18
Mailsi||PK|5
Los Ángeles||CL|30
Haimen||CN|0
Karabük||TR|2
Ntuzuma||ZA|14
Tsuruoka||JP|12
Saint Peters||GB|15
Barbacena||BR|7
Uruma||JP|12
Debre Tabor||ET|37
Sakiet ed Daier||TN|158
Nzega||TZ|29
Abilene||US|53
Ban Samae Dam||TH|18
Shahecheng||CN|0
Kumbo||CM|105
Ottawa South||CA|48
Willemstad||CW|253
Bălţi||MD|170
Dokri||PK|5
Az Zulfī||SA|31
Sultan Kudarat||PH|44
Jagādhri||IN|6
Huixquilucan||MX|8
Arapongas||BR|7
Semnan||IR|24
León||ES|42
San Francisco de Macorís||DO|66
Yushu|Jilin|CN|0
Yuanlin||TW|19
Santa Tecla||SV|188
Sorriso||BR|177
Ciudad Valles||MX|8
Ouahigouya||BF|57
Poblacion||PH|44
Kashihara-shi||JP|12
Ashmūn||EG|13
Ağrı||TR|2
Leeuwarden||NL|142
Bến Tre||VN|4
Monza||IT|62
New Mirpur City||PK|5
Chía||CO|21
Olanchito||HN|143
Targówek||PL|84
Lecheng||CN|0
Nancun||CN|0
Marand||IR|24
As Sinbillāwayn||EG|13
Crawley||GB|15
Rudnyy||KZ|235
Magangué||CO|21
Itaguaí||BR|7
Bemowo||PL|84
Metz||FR|69
Jiupu||CN|0
Dārjiling||IN|6
Baoshan|Heilongjiang|CN|0
Salvaleón de Higüey||DO|66
Thaton||MM|32
Kurichchi||IN|6
Lumajang||ID|17
Ise||JP|12
Hagonoy||PH|44
Samandağ||TR|2
Caraguatatuba||BR|7
Birigui||BR|7
Pinsk||BY|82
Telde||ES|210
Indramayu||ID|17
Relizane||DZ|60
Bordj el Kiffan||DZ|60
Manas||KG|139
Kirishima||JP|12
Orizaba||MX|8
Luoyang|Guangdong|CN|0
Toba Tek Singh||PK|5
Honmachi||JP|12
Wolfsburg||DE|41
Umuarama||BR|7
Niihama||JP|12
Jiaohe||CN|0
Igarassu||BR|87
Dos Hermanas||ES|42
Tabuk||PH|44
Dam Dam||IN|6
Hoima||UG|86
Wuda||CN|0
Az Zubayr||IQ|23
Beppu||JP|12
Hardoī||IN|6
Behbahān||IR|24
Itatiba||BR|7
Huangzhou||CN|0
Puruliya||IN|6
Ubon Ratchathani||TH|18
Virginia||ZA|14
Brits||ZA|14
Recklinghausen||DE|41
Zhoucun||CN|0
Cherkessk||RU|9
Haveli Lakha||PK|5
Al Maḩmūdīyah||IQ|23
Maastricht||NL|142
Amherst||US|16
Tekirdağ||TR|2
Shahr-e Ṣadrā||IR|24
Victorville||US|38
Burton upon Trent||GB|15
Calumpit||PH|44
Lat Phrao||TH|18
Göttingen||DE|41
Titiwangsa||MY|101
Phasi Charoen||TH|18
Zābol||IR|24
Kaya||BF|57
Xiangcheng||CN|0
Dharmavaram||IN|6
Ādīgrat||ET|37
Kotamobagu||ID|99
Carora||VE|45
Vallejo||US|38
Bhadreswar||IN|6
Dorūd||IR|24
Bern||CH|204
San Pedro de la Paz||CL|30
Nagaon||IN|6
Lahti||FI|165
Vejalpur||IN|6
Longshui||CN|0
Siracusa||IT|62
Mubende||UG|86
Stara Zagora||BG|121
Ondjiva||AO|51
Alberton||ZA|14
Chikmagalūr||IN|6
Ekibastuz||KZ|75
Algeciras||ES|42
Lafayette||US|53
Lianhe||CN|0
Chico||US|38
Bhadrak||IN|6
Bagé||BR|7
North Stamford||US|16
Bergamo||IT|62
Ruse||BG|121
Sawai Madhopur||IN|6
Chơn Thành||VN|4
Ambikāpur||IN|6
Eunápolis||BR|52
Apalit||PH|44
Hartford||US|16
Bukittinggi||ID|17
Dolisie||CG|73
Ejido||VE|45
Berkeley||US|38
Nova Lima||BR|7
Plaridel||PH|44
West Palm Beach||US|16
Kashiwara||JP|12
Uruguaiana||BR|7
Ikoma||JP|12
Heilbronn||DE|41
El Mourouj||TN|158
Ţūz Khūrmātū||IQ|23
Trento||IT|62
Shahdad Kot||PK|5
Catchiungo||AO|51
Ingolstadt||DE|41
Lichuan||CN|0
Bukit Bintang||MY|101
La Concepción||VE|45
Ulm||DE|41
Mandoli||IN|6
San Carlos||VE|45
Włocławek||PL|84
Allentown||US|16
Satara||IN|6
Bao'an Centre||CN|0
Charsadda||PK|5
Fernando de la Mora||PY|98
Chūru||IN|6
Perugia||IT|62
Gangāpur||IN|6
Zhujing||CN|0
Guelma||DZ|60
Zhaoyuan||CN|0
Nabatîyé et Tahta||LB|80
Rustaq||OM|152
Orekhovo-Zuyevo||RU|9
Gereida||SD|76
Cabudwaaq||SO|37
Cheremushky||UA|46
Madhyapur Thimi||NP|102
Saint-Louis-de-Terrebonne||CA|48
Evansville||US|53
Bonon||CI|25
Bottrop||DE|41
Ghotki||PK|5
Kwekwe||ZW|92
Malindi||KE|34
Ban I Chang||TH|18
Rize||TR|2
Almirante Tamandaré||BR|7
Palm Bay||US|16
Ann||MM|32
Leiden||NL|142
Thon Buri||TH|18
Ajax||CA|48
Sambrial||PK|5
Pescara||IT|62
Modakeke||NG|3
Nobeoka||JP|12
Silang||PH|44
Amanfrom||GH|56
Marituba||BR|96
Paulo Afonso||BR|52
Moḩammad Shahr||IR|24
Īẕeh||IR|24
Nazilli||TR|2
Daitō||JP|12
Hòa Cường||VN|4
Lira||UG|86
Pforzheim||DE|41
Salihli||TR|2
Port Dickson||MY|101
Berkane||MA|40
Catanduva||BR|7
Dordrecht||NL|142
Battambang||KH|90
Offenbach||DE|41
Kitami||JP|12
Vĩnh Yên||VN|18
Madhavaram||IN|6
Cagua||VE|45
Fujairah||AE|39
Mandimba||MZ|113
Reykjavík||IS|254
Dohad||IN|6
Cheltenham||GB|15
Huaraz||PE|20
Santa Coloma de Gramenet||ES|42
Santana||BR|96
Araxá||BR|7
Piraquara||BR|7
Barshi||IN|6
Bắc Quang||VN|4
Xunchang||CN|0
Hưng Yên||VN|18
Miramar||MX|123
Bremerhaven||DE|41
Queenstown||ZA|14
Nanbin||CN|0
Bandar-e Anzalī||IR|24
Khlong Luang||TH|18
Ādilābād||IN|6
Fargo||US|53
Brugge||BE|131
Jhunjhunūn||IN|6
Iguala de la Independencia||MX|8
Sarandi||BR|7
Zomba||MW|125
Sepatan||ID|17
Malita||PH|44
Zielona Góra||PL|84
Luodian||CN|0
Jetpur||IN|6
Uppal Kalan||IN|6
São Lourenço da Mata||BR|87
Maghāghah||EG|13
Pita Kotte||LK|167
Guiguinto||PH|44
Gudivāda||IN|6
Setúbal||PT|190
Torrejón de Ardoz||ES|42
Aizu-Wakamatsu||JP|12
Bama||NG|3
Ilobu||NG|3
Manolo Fortich||PH|44
Itabira||BR|7
Kiến An||VN|18
Jandira||BR|7
Guaratinguetá||BR|7
San Rafael||AR|255
Shaoshan||CN|0
Bārān||IN|6
Narmadapuram||IN|6
Amreli||IN|6
Nakhon Pathom||TH|18
Manfalūţ||EG|13
Kakegawa||JP|12
Handa||JP|12
Wushan||CN|0
Abomey||BJ|161
Sokodé||TG|67
Araguari||BR|7
Tarnów||PL|84
Bangkok Noi||TH|18
Jalingo||NG|3
Saanich||CA|164
Ibanda||UG|86
Nyíregyháza||HU|83
Sano||JP|12
Karatsu||JP|12
Achinsk||RU|126
Pudukkottai||IN|6
Shunyi||CN|0
Rotherham||GB|15
Ciudad de Villa de Álvarez||MX|8
Rouiba||DZ|60
Banyuwangi||ID|17
Tebingtinggi||ID|17
Tigwav||HT|114
Narasaraopet||IN|6
Lisala||CD|1
Badin||PK|5
Banfora||BF|57
Punta Arenas||CL|256
Kadoma||ZW|92
Midsayap||PH|44
Camboriú||BR|7
Pyin Oo Lwin||MM|32
Clearwater||US|16
Himamaylan||PH|44
Independence||US|53
Heroica Guaymas||MX|149
Kedungwuni||ID|17
Ilebo||CD|63
Kristiansand||NO|127
Longjing||CN|0
Kroonstad||ZA|14
Remscheid||DE|41
Billings||US|156
Möng Yang||MM|32
Čačak||RS|111
Ann Arbor||US|168
Los Baños||PH|44
Duekoué||CI|25
Higashikurume||JP|12
Rishra||IN|6
Pinhais||BR|7
Kyzyl||RU|126
Cadiz||ES|42
Dąbrowa Górnicza||PL|84
Passos||BR|7
Fāqūs||EG|13
Tacurong||PH|44
Hōfu||JP|12
Gabela||AO|51
Funza||CO|21
Merauke||ID|205
Baripāda||IN|6
Kōnosu||JP|12
Soreang||ID|17
Dinaig||PH|44
Manp’o||KP|43
Muktsar||IN|6
El Monte||US|38
Tubarão||BR|7
Forlì||IT|62
Azamgarh||IN|6
Santa Maria|Federal District|BR|7
Masaka||UG|86
Cờ Đỏ||VN|4
Taldykorgan||KZ|75
Gulin||CN|0
Thung Khru||TH|18
Barnāla||IN|6
Yelahanka||IN|6
Pattaya||TH|18
Chittorgarh||IN|6
Chenggu||CN|0
Orléans||FR|69
Rouen||FR|69
Tinsukia||IN|6
Westminster||US|156
Dasha||CN|0
Yakeshi||CN|0
Makumbako||TZ|29
Khargone||IN|6
Mariara||VE|45
Digos||PH|44
Tshilenge||CD|63
Aïn Beïda||DZ|60
Shahre Jadide Andisheh||IR|24
Breves||BR|96
Alcobendas||ES|42
Kissidougou||GN|78
San Tung Chung Hang||HK|22
Round Rock||US|53
Noginsk||RU|9
Tinaquillo||VE|45
Wilmington||US|16
Cavite City||PH|44
Formosa||BR|7
Tandil||AR|47
Zoetermeer||NL|142
São Gonçalo do Amarante||BR|58
Sri Jayewardenepura Kotte||LK|167
Nasushiobara||JP|12
Várzea Paulista||BR|7
Baisha||CN|0
Banī Mazār||EG|13
Taunsa||PK|5
Urasoe||JP|12
Yelets||RU|9
Suan Luang||TH|18
Parla||ES|42
Mỹ Hào||VN|18
Anliu||CN|0
Ribeirão Pires||BR|7
Recanto das Emas||BR|7
Chunga||ZM|65
Bīshah||SA|31
Novo-Peredelkino||RU|9
Baidyabāti||IN|6
Okigwe||NG|3
Ar Rifā‘||BH|241
Kasese||UG|86
Tianfu||CN|0
Arvada||US|156
Otaru||JP|12
Tayabas||PH|44
Inkisi||CD|1
Iriga City||PH|44
Thornhill||CA|48
Vacoas||MU|246
Beaumont||US|53
Vlorë||AL|202
Sanxia||TW|19
Provo||US|156
Tucuruí||BR|96
Bastī||IN|6
Peoria|Illinois|US|53
Ezeiza||AR|47
Xiva||UZ|178
Amasya||TR|2
Mendoza||AR|255
Balkh||AF|33
Cubatão||BR|7
Mingshui||CN|0
Phong Điền||VN|18
Nova Serrana||BR|7
Wang Thonglang||TH|18
Carlsbad||US|38
Mandera||KE|34
Qiaotou||CN|0
Gyumri||AM|122
Silopi||TR|2
Gangavati||IN|6
Ambur||IN|6
Tangará da Serra||BR|177
Gorzów Wielkopolski||PL|84
Simões Filho||BR|52
Giridih||IN|6
Phool Nagar||PK|5
Quezon||PH|44
Aryanah||TN|158
Tungipara||BD|10
Ichinoseki||JP|12
Khenchela||DZ|60
Khon Kaen||TH|18
Odessa||US|53
Catalão||BR|7
Tando Muhammad Khan||PK|5
Springfield|Illinois|US|53
Somaroboro||ZA|14
Guadalajara de Buga||CO|21
Pamanukan||ID|17
Codó||BR|58
Pardīs||IR|24
Pleiku||VN|4
Downey||US|38
Lower Hutt||NZ|91
Yuyao||CN|0
Rānyah||IQ|23
Hatsukaichi||JP|12
Tung Chung||HK|22
Salto||UY|112
Siirt||TR|2
Zhaozhou||CN|0
Punta Cardón||VE|45
Akishima||JP|12
Itacoatiara||BR|64
Chililabombwe||ZM|65
Rivière-des-Prairies–Pointe-aux-Trembles||CA|48
Worthing||GB|15
Navojoa||MX|149
Offa||NG|3
Tobolsk||RU|97
Tōkai||JP|12
Wardha||IN|6
Wansheng||CN|0
Pattoki||PK|5
Wayaobu||CN|0
Hikone||JP|12
Nagahama||JP|12
Pingshan||CN|0
Songyuan||CN|0
Maba||CN|0
Fujimino||JP|12
Doncaster||GB|15
Bình Thủy||VN|4
Dumaguete||PH|44
Jaén||ES|42
Chengqiao||CN|0
Chorzów||PL|84
Louga||SN|54
Hoàng Mai||VN|18
Yaritagua||VE|45
Shahdadpur||PK|5
Itumbiara||BR|7
Khwisero||KE|34
Costa Mesa||US|38
Jauharabad||PK|5
Miami Gardens||US|16
Bagrām||AF|33
Chesterfield||GB|15
North Peoria||US|53
Shchyolkovo||RU|9
Al Fashn||EG|13
Fairfield||US|38
Guanabacoa||CU|68
Hammanskraal||ZA|14
Ōshū||JP|12
Taourirt||MA|40
Ţalkhā||EG|13
Neili||TW|19
Vihari||PK|5
Taonan||CN|0
Youkaichi||JP|12
Kazo||JP|12
Santa Lucía Cotzumalguapa||GT|133
Jönköping||SE|94
Tadepalligudem||IN|6
Haikou|Yunnan|CN|0
Lansing||US|168
Chanduasi||IN|6
Bagaha||IN|6
Nefteyugansk||RU|97
Reutlingen||DE|41
Upata||VE|45
Shaowu||CN|0
Mengmao||CN|0
Lawang||ID|17
Bouskoura||MA|40
Satu Mare||RO|81
Itanhaém||BR|7
Kaiyuan|Liaoning|CN|0
Kisii||KE|34
Petržalka||SK|199
Kāzerūn||IR|24
Achalpur||IN|6
Planaltina|Goiás|BR|7
Guanare||VE|45
Wuzhishan||CN|0
Rochester|Minnesota|US|53
Gondal||IN|6
Chichawatni||PK|5
Farīdpur||BD|10
Apopa||SV|188
Carmona||PH|44
Laoag||PH|44
Elgin||US|53
Dharashiv||IN|6
Xigang||CN|0
Chóngfú||CN|0
Taipa||MO|166
Port Blair||IN|6
Minatitlán||MX|8
Esuk Oron||NG|3
Atbara||SD|76
Vicenza||IT|62
Ciudad Guzmán||MX|8
Ballarat||AU|28
Tocoa||HN|143
West Jordan||US|156
Bagalkot||IN|6
Lomas de Zamora||AR|47
Yeoju||KR|11
Dūmā||SY|71
Winterthur||CH|204
Novokuybyshevsk||RU|119
Bou Saâda||DZ|60
Abnūb||EG|13
Qūchān||IR|24
Manacapuru||BR|64
Kuningan||ID|17
Suriāpet||IN|6
Kandy||LK|167
Zefta||EG|13
Bangaon||IN|6
Inglewood||US|38
Kilis||TR|2
Terrebonne||CA|48
Set Ka Lay||MM|32
Chelmsford||GB|15
Chiquimula||GT|133
Cileunyi||ID|17
Ashoknagar Kalyangarh||IN|6
Mongu||ZM|65
Mulhouse||FR|69
Al Fqih Ben Çalah||MA|40
Pulilan||PH|44
Beau Bassin-Rose Hill||MU|246
Tuscaloosa||US|53
Sogamoso||CO|21
Mbale||UG|86
Montreuil||FR|69
Terni||IT|62
Deesa||IN|6
Navadwīp||IN|6
Maran||MY|101
Nandurbar||IN|6
Kasuga||JP|12
Nsukka||NG|3
Nguru||NG|3
Mabopane||ZA|14
Namur||BE|131
Cambé||BR|7
Encheng||CN|0
Herzliya||IL|135
Turhal||TR|2
Gò Vấp||VN|4
Richardson||US|53
Bokhtar||TJ|160
Hadejia||NG|3
Zhuji||CN|0
Perpignan||FR|69
Lowell||US|16
Lavras||BR|7
São Pedro da Aldeia||BR|7
Caen||FR|69
Açailândia||BR|58
Borāzjān||IR|24
Yenangyaung||MM|32
Gresham||US|38
Antioch||US|38
Paulínia||BR|7
Manzini||SZ|257
St. John's||CA|258
Masindi||UG|86
Matsutō||JP|12
Cambridge||US|16
Kuchlagh||PK|5
Sultānpur||IN|6
Delhi Cantonment||IN|6
Firozpur||IN|6
Bayugan||PH|44
High Point||US|16
Datun||CN|0
Manchester||US|16
Bāneh||IR|24
Gulshan||BD|10
Kresek||ID|17
Bender||MD|170
Mbombela||ZA|14
Sembawang Estate||SG|27
Gabès||TN|158
Orkney||ZA|14
Qingnian||CN|0
Temecula||US|38
Lucapa||AO|51
Qal‘at Sukkar||IQ|23
An Nu‘mānīyah||IQ|23
Kufa||IQ|23
Ressano Garcia||MZ|113
Noyabrsk||RU|97
Sengerema||TZ|29
Bataysk||RU|9
Pisa||IT|62
Linshui||CN|0
Kamagaya||JP|12
Sutton Coldfield||GB|15
Hailun||CN|0
Maramag||PH|44
Kecskemét||HU|83
Seversk||RU|180
Ciamis||ID|17
Murrieta||US|38
Brovary||UA|46
Santo Antônio de Jesus||BR|52
Lak Si||TH|18
Wakefield||GB|15
Centennial||US|156
Shilong||CN|0
Richmond|California|US|38
Thới Lai||VN|4
Vilhena||BR|183
Pandit Deen Dayal Upadhyaya Nagar||IN|6
Didao||CN|0
Arsuz||TR|2
Pelabuhanratu||ID|17
Marugame||JP|12
Habikino||JP|12
Arzamas||RU|9
Phalaborwa||ZA|14
Walthamstow||GB|15
Pueblo||US|156
Ijebu-Igbo||NG|3
Sergiyev Posad||RU|9
Talisay|Western Visayas|PH|44
San Juan||AR|252
Sehore||IN|6
Jianchang||CN|0
Hulan||CN|0
Matagalpa||NI|134
Khlong Toei||TH|18
Leninsk-Kuznetsky||RU|182
Kamyanets-Podilskyi||UA|46
Kiryū||JP|12
Handeni||TZ|29
Balombo||AO|51
Thunder Bay||CA|48
Iwatsuki||JP|12
Pearland||US|53
Dehui||CN|0
Pangkalanbuun||ID|159
Waterbury||US|16
Greeley||US|156
Boulogne-Billancourt||FR|69
Warīsān||AE|39
Kalisz||PL|84
Baia Mare||RO|81
Coronel Fabriciano||BR|7
Mascara||DZ|60
Maranguape||BR|58
Uromi||NG|3
Katumba||TZ|29
Móng Cái||VN|18
Kanpur Cantonment||IN|6
Komatsu||JP|12
West Covina||US|38
Enterprise||US|38
Bānsbāria||IN|6
Girón||CO|21
Baghlān||AF|33
Muriaé||BR|7
Hanjia||CN|0
Trincomalee||LK|167
Santiago||PH|44
Taibai||CN|0
Dagenham||GB|15
Xuyong||CN|0
North Charleston||US|16
Sohar||OM|152
Nehe||CN|0
Abu Gharaq||IQ|23
Oktyabrsky||RU|97
Tadpatri||IN|6
Birnin Kebbi||NG|3
Santa Cruz||PH|44
Everett||US|38
An Nuhūd||SD|76
Ŭllyul||KP|43
Hadera||IL|135
Rijeka||HR|163
Douliu||TW|19
Luis Eduardo Magalhães||BR|52
Catbalogan||PH|44
College Station||US|53
As Salţ||JO|110
Mishima||JP|12
Baía Farta||AO|51
Jalpāiguri||IN|6
Jalai Nur||CN|0
Tajimi||JP|12
Castelar||AR|47
Pompano Beach||US|16
Coronel||CL|30
Bacabal||BR|58
Novo Gama||BR|7
Dusit||TH|18
Pishin||PK|5
Mandurah||AU|59
Basingstoke||GB|15
Bandırma||TR|2
Maidstone||GB|15
Tieli||CN|0
Umm Qaşr||IQ|23
Butterworth||MY|101
Shaping||CN|0
Labé||GN|78
Chālūs||IR|24
Koszalin||PL|84
Bolzano||IT|62
South Fulton||US|16
Ubá||BR|7
Sherpur||BD|10
Obninsk||RU|9
Girardot City||CO|21
Koblenz||DE|41
Itaperuna||BR|7
Siegen||DE|41
Mangalagiri||IN|6
Taquara||BR|7
Thohoyandou||ZA|14
As Suwayq||OM|152
Norwalk||US|38
Yên Vinh||VN|18
Mitrovicë||XK|111
Yevpatoriya||UA|185
Pati||ID|17
Elista||RU|9
Dera Murad Jamali||PK|5
Taungoo||MM|32
Bedford||GB|15
Bagong Silangan||PH|44
Kangnyŏng||KP|43
Catia La Mar||VE|45
Boulder||US|156
Anning||CN|0
Ituiutaba||BR|7
Rayong||TH|18
Sirte||LY|109
Kotri||PK|5
Cherëmushki||RU|9
Broken Arrow||US|53
Daly City||US|38
Cikarang||ID|17
Arlit||NE|107
Bahārestān||IR|24
Ba Đồn||VN|18
Ranebennur||IN|6
Longjiang||CN|0
Hwado||KR|11
Buhe||CN|0
Hammamet||TN|158
Pindiga||NG|3
Berdyansk||UA|46
Toufen||TW|19
Mīāneh||IR|24
Dakhla||EH|238
Paniqui||PH|44
Novotroitsk||RU|97
Bergisch Gladbach||DE|41
Rangamati||BD|10
Alchevsk||UA|46
Sơn La||VN|18
Mingachevir||AZ|61
Legnica||PL|84
Drammen||NO|127
Pare||ID|17
Tokoza||ZA|14
Balsas||BR|58
Sydney||CA|259
Derbent||RU|9
Xinghua||CN|0
Khurja||IN|6
Mati||PH|44
Arjawinangun||ID|17
Le Plateau-Mont-Royal||CA|48
Funchal||PT|260
Kishanganj||IN|6
Yautepec||MX|8
Jataí||BR|7
Azare||NG|3
Nantou||TW|19
Ipojuca||BR|87
Lahad Datu||MY|193
Subulussalam||ID|17
Paragominas||BR|96
Bukama||CD|63
Ponnāni||IN|6
Tanza||PH|44
Inzai||JP|12
Bhairab Bāzār||BD|10
Hindaun||IN|6
Jamālpur||IN|6
Abū Tīj||EG|13
Coatepeque||GT|133
Baraki||DZ|60
Robāţ Karīm||IR|24
'Ākra||IQ|23
Sandy Springs||US|16
Burbank||US|38
Taling Chan||TH|18
San Justo||AR|47
Hòa Bình||VN|18
Saint-Paul||RE|247
Ourense||ES|42
Nāgaur||IN|6
Riacho Fundo II||BR|7
Green Bay||US|53
Mityana||UG|86
Jizan||SA|31
Texcoco de Mora||MX|8
Bang Bon||TH|18
Nikopol||UA|46
Santa Maria||US|38
San Francisco De Borja||PE|20
Yidu||CN|0
Nancy||FR|69
Kuala Krai||MY|101
Zhonghe||CN|0
Puyang Chengguanzhen||CN|0
Ikeda||JP|12
Waterloo||CA|48
Ambala Sadar||IN|6
Chinautla||GT|133
Salzgitter||DE|41
Ville-Marie||CA|48
Bhiwadi||IN|6
Būndi||IN|6
Miryalaguda||IN|6
Daxing||CN|0
Assis||BR|7
Santa Cruz do Capibaribe||BR|87
Yezhou||CN|0
Hidalgo del Parral||MX|137
Saijō||JP|12
Jena||DE|41
Wichita Falls||US|53
Brantford||CA|48
Gera||DE|41
Tuyên Quang||VN|18
Al Fāw||IQ|23
Angoche||MZ|113
Depok|Yogyakarta|ID|17
Toride||JP|12
Mostar||BA|157
Mazyr||BY|82
Kamloops||CA|164
Mazabuka||ZM|65
Lakeland||US|16
Zhezqazghan||KZ|75
Pailou||CN|0
Lo Prado||CL|30
Tizi Ouzou||DZ|60
Pulandian||CN|0
Helsingborg||SE|94
Abreu e Lima||BR|87
Kot Addu||PK|5
Bouaflé||CI|25
Kara||TG|67
Clovis||US|38
Kafue||ZM|65
Campo Mourão||BR|7
Salaqi||CN|0
Kalulushi||ZM|65
Lewisville||US|53
Oued Zem||MA|40
Weldiya||ET|37
Soyībug||IN|6
Kiselëvsk||RU|182
Jishu||CN|0
El Kelaa des Srarhna||MA|40
Séguéla||CI|25
Ourinhos||BR|7
Totonicapán||GT|133
Ad-Damir||SD|76
Jagtiāl||IN|6
Woking||GB|15
Roorkee||IN|6
Edéa||CM|105
Yuxi||CN|0
Lincoln||GB|15
Poá||BR|7
Bashan||CN|0
Nkpor||NG|3
Berbérati||CF|148
Sangla Hill||PK|5
Tongren||CN|0
Tyler||US|53
Male||MV|261
El Cajon||US|38
Piacenza||IT|62
Gardez||AF|33
Zhanaozen||KZ|249
Gangu Chengguanzhen||CN|0
Teziutlan||MX|8
Kolda||SN|54
Udgīr||IN|6
San Mateo||US|38
Viseu||PT|190
Nagda||IN|6
Moers||DE|41
Brandon||US|16
Buzău||RO|81
Reus||ES|42
Prabumulih||ID|17
Itabaiana||BR|128
Francistown||BW|228
Isehara||JP|12
Queluz||PT|190
Betūl||IN|6
Chikushino-shi||JP|12
Turgutlu||TR|2
Lida||BY|82
Taitung||TW|19
San||ML|35
Jahānābād||IN|6
Lethbridge||CA|108
Velikiye Luki||RU|9
Kashipur||IN|6
Rialto||US|38
West Bromwich||GB|15
Ghazīpur||IN|6
Tanjung Pandan||ID|17
Ikere-Ekiti||NG|3
Hildesheim||DE|41
Kharian||PK|5
Bendigo||AU|28
Rantauprapat||ID|17
Nkayi||CG|73
Amaravati||IN|6
Pārsābād||IR|24
Lahān||NP|102
Liberec||CZ|118
Nagapattinam||IN|6
Qurayyat||SA|31
Buxar||IN|6
Portmore||JM|136
Santa Rosa||AR|189
Palma Soriano||CU|68
Pushkino||RU|9
Khushāb||PK|5
Lafiagi||NG|3
Caieiras||BR|7
Xincheng||CN|0
Pasrur||PK|5
Belawan||ID|17
Pano Aqil||PK|5
Piatra Neamţ||RO|81
Cabudare||VE|45
Erlangen||DE|41
Tepexpan||MX|8
Tivaouane||SN|54
Entebbe||UG|86
Davenport||US|53
Darnah||LY|109
Dayrūţ||EG|13
Edison||US|16
Curicó||CL|30
Kangsŏn||KP|43
La Vega||DO|66
Shāhzādpur||BD|10
Tulancingo||MX|8
Yono||JP|12
Apatzingán||MX|8
Hillsboro||US|38
Mormugao||IN|6
Seoni||IN|6
Shabqadar||PK|5
Sabanalarga||CO|21
Jishou||CN|0
Ngong||KE|34
Francisco Beltrão||BR|7
Sebeta||ET|37
Artëm||RU|176
Tsuyama||JP|12
Limerick||IE|130
Aurangābād||IN|6
Lampa||CL|30
Sungai Penuh||ID|17
Ukhta||RU|9
Japeri||BR|7
Nakhon Si Thammarat||TH|18
Shuifu||CN|0
Kani||JP|12
Ōnojō||JP|12
Kot Radha Kishan||PK|5
Al Jumayl||LY|109
Maldonado||UY|112
Venlo||NL|142
Mairiporã||BR|7
Novara||IT|62
Shūshtar||IR|24
Al-Musayab||IQ|23
Parintins||BR|64
Hedong||CN|0
Hinganghāt||IN|6
Zonguldak||TR|2
Iğdır||TR|2
Kawachi-Nagano||JP|12
Eastbourne||GB|15
Dhamtari||IN|6
Delta||CA|164
Orsha||BY|82
Worcester||GB|15
Las Cruces||US|156
Székesfehérvár||HU|83
Lagarto||BR|128
Bath||GB|15
Sidi Slimane||MA|40
Leme||BR|7
Iida||JP|12
Los Puertos de Altagracia||VE|45
South Bend||US|141
Kansk||RU|126
Chilliwack||CA|164
Queenstown Estate||SG|27
Argenteuil||FR|69
Khanty-Mansiysk||RU|97
Isulan||PH|44
Mbaké||SN|54
Pavlohrad||UA|46
Burayu||ET|37
Chilakalūrupet||IN|6
Malappuram||IN|6
Ébolowa||CM|105
Dartmouth||CA|196
Orihuela||ES|42
Sangju||KR|11
Perling||MY|101
Albany||US|16
São Cristóvão||BR|128
Medina Estates||GH|56
Chakwal||PK|5
Ngã Bảy||VN|4
Gillingham||GB|15
Suruç||TR|2
Huacheng||CN|0
Ocaña||CO|21
Hồng Ngự||VN|4
Daoukro||CI|25
Tokuyama||JP|12
Ţimā||EG|13
Donghae City||KR|11
Standerton||ZA|14
Kanoya||JP|12
Mokopane||ZA|14
Dikirnis||EG|13
New Bedford||US|16
Lāhījān||IR|24
Leuven||BE|131
Mezhdurechensk||RU|182
Bānswāra||IN|6
Jolo||PH|44
Elbasan||AL|202
Ijok||MY|101
Vista||US|38
Davie||US|16
Errachidia||MA|40
Twifu Praso||GH|56
Red Deer||CA|108
Solikamsk||RU|97
El Progreso||HN|143
Chirmiri||IN|6
Barra do Piraí||BR|7
Chikusei||JP|12
Sungailiat||ID|17
Arezzo||IT|62
Calasiao||PH|44
Glazov||RU|119
Rosarito||MX|79
Kallithéa||GR|162
Ahar||IR|24
Juan Díaz||PA|207
Yên Bái||VN|18
Grogol||ID|17
Nāḩiyat al Iskandarīyah||IQ|23
Puerto Barrios||GT|133
Bakwa||CD|63
Itārsi||IN|6
Votuporanga||BR|7
Si Maha Phot||TH|18
Hà Tiên||VN|4
Masjed Soleymān||IR|24
Los Rastrojos||VE|45
Vasco da Gama||IN|6
Torbat-e Jām||IR|24
Thākurgaon||BD|10
Barakaldo||ES|42
Ermelo||ZA|14
Klagenfurt am Wörthersee||AT|85
Linxi||CN|0
Tiébo||SN|54
Gangtok||IN|6
Datia||IN|6
Sakado||JP|12
Sakata||JP|12
Ust’-Ilimsk||RU|175
Girona||ES|42
Renton||US|38
Chust||UZ|74
Kalmunai||LK|167
Udine||IT|62
Xinzhai||CN|0
Phagwāra||IN|6
Izumisano||JP|12
Trier||DE|41
Ginowan||JP|12
Inda Silasē||ET|37
Negara||ID|99
Caçapava||BR|7
Qaşr Bin Ghashīr||LY|109
Renala Khurd||PK|5
Punta Cana||DO|66
Roanoke||US|16
Yanjia||CN|0
Kangding||CN|0
Suifenhe||CN|0
Airoli||IN|6
Shahrak-e Pardīsān||IR|24
P’yŏngsŏng||KP|43
Tājūrā’||LY|109
Sentul||MY|101
Seri Manjung||MY|101
Bandar Mahkota Cheras||MY|101
Alasia||NG|3
Raja Jang||PK|5
Model Town||PK|5
Subotica||RS|111
Nyagatare||RW|124
Sabt Alalayah||SA|31
Sakiet ez Zit||TN|158
Šiauliai||LT|186
Paoy Paet||KH|90
Thimphu||BT|262
Bridgetown||BB|263
Erdenet||MN|146
Brikama||GM|217
Maribor||SI|224
Río Gallegos||AR|264
Shkodër||AL|202
Owendo||GA|144
Frederiksberg||DK|120
Gjakovë||XK|111
Nouméa||NC|265
Magadan||RU|266
Nasinu||FJ|267
Türkmenbaşy||TM|129
Tartu||EE|208
Thakhèk||LA|147
Fort-de-France||MQ|268
Mogoditshane||BW|228
Arecibo||PR|203
Gitarama||RW|124
Al Farwānīyah||KW|169
Nitra||SK|199
Moncton||CA|269
Gbarnga||LR|93
Melilla||ES|270
Galway||IE|130
Panevėžys||LT|186
Maun||BW|228
Makeni||SL|151
Rivera||UY|112
Karakol||KG|139
Saint-Pierre||RE|247
Darhan||MN|146
Prešov||SK|199
David||PA|207
Montego Bay||JM|136
Kelo||TD|103
Le Tampon||RE|247
Paysandú||UY|112
Tallaght||IE|130
Atakpamé||TG|67
Curepipe||MU|246
Daugavpils||LV|155
Vanadzor||AM|122
Colón||PA|207
Pakse||LA|147
Suva||FJ|267
Quatre Bornes||MU|246
Luxembourg||LU|271
Lae||PG|223
Mbabane||SZ|257
Buchanan||LR|93
Osijek||HR|163
Rundu||NA|209
Kpalimé||TG|67
Kumanovo||MK|195
Molepolole||BW|228
Keren||ER|181
Moroni||KM|272
Prilep||MK|195
Walvis Bay||NA|209
Oyem||GA|144
Sitrah||BH|241
Suva Reka||XK|111
Larnaca||CY|236
Tokmok||KG|139
Karonga||MW|125
Bitola||MK|195
Mindelo||CV|251
Al Faḩāḩīl||KW|169
Stróvolos||CY|236
Chaguanas||TT|273
Liepāja||LV|155
Zadar||HR|163
Sokhumi||GE|9
Ban Khoan||LA|147
Belize City||BZ|274
Gitega||BI|153
Čair||MK|195
Bandar Seri Begawan||BN|275
Ganta||LR|93
Limón||CR|218
Kiffa||MR|116
Maputsoe||LS|212
Ngozi||BI|153
Cayenne||GF|276
Dar Naim||MR|116
Kuwait City||KW|169
Néma||MR|116
Mpanda||BI|153
Kayes||CG|73
Nikšić||ME|229
Saint-André||RE|247
Ushuaia||AR|277
Sukuta||GM|217
Mon Repos||TT|273
Honiara||SB|278
Rumonge||BI|153
Rîbniţa||MD|170
San Fernando||TT|273
Jelgava||LV|155
Mamoudzou||YT|279
Narva||EE|208
Az̧ Z̧a‘āyin||QA|216
Les Abymes||GP|280
São Tomé||ST|281
Swakopmund||NA|209
Lautoka||FJ|267
Kakata||LR|93
Sé||MO|166
Jūrmala||LV|155
Saint John’s||AG|282
Saint Croix||VI|283
Abovyan||AM|122
Ali Sabih||DJ|173
Hrazdan||AM|122
Gabú||GW|198
Port of Spain||TT|273
Talinding||GM|217
Saipan||MP|284
Alajuela||CR|218
Mandeville||JM|136
Mohale's Hoek||LS|212
Lucaya||BS|233
Himora||ER|181
Coyhaique||CL|285
Faji Kunda||GM|217
Contumo||GW|198
Liberia||CR|218
Mafeteng||LS|212
Dededo Village||GU|286
Choibalsan||MN|146
Reino de Bandim||GW|198
Linden||GY|232
Hlotse||LS|212
Benjamin Constant||BR|287
Oshakati||NA|209
Boujdour||EH|238
Famagusta||CY|288
Nadi||FJ|267
Sengkurong||BN|275
Le Lamentin||MQ|268
Apia||WS|289
Tarawa||KI|290
Arawa||PG|291
Pärnu||EE|208
Kópavogur||IS|254
Paraíso||CR|218
Nalayh||MN|146
Umm Ghuwaylīnah||QA|216
Mentiri||BN|275
Celje||SI|224
Kranj||SI|224
Banjul||GM|217
Esch-sur-Alzette||LU|271
Luhuan||MO|166
Port-Vila||VU|292
Af’abet||ER|181
Rio Claro||TT|273
Kohtla-Järve||EE|208
New Amsterdam||GY|232
Mount Hagen||PG|223
Bafatá||GW|198
Monaco||MC|293
Dikhil||DJ|173
San Pawl il-Baħar||MT|294
Juneau||US|295
Hafnarfjörður||IS|254
Kuala Belait||BN|275
Baie-Mahault||GP|280
Ulaangom||MN|296
Oranjestad||AW|297
Faaa||PF|298
George Town||KY|299
El Marsa||EH|238
Le Gosier||GP|280
Whitehorse||CA|300
Popondetta||PG|223
Ojinaga||MX|301
Saint Helier||JE|302
Labasa||FJ|267
Phuntsholing||BT|262
Freeport||BS|233
Gibraltar||GI|303
Papeete||PF|298
Matoury||GF|276
Moutsamoudou||KM|272
Douglas||IM|304
Koper||SI|224
Punaauia||PF|298
Majuro||MH|305
Gros Islet||LC|306
Petit-Bourg||GP|280
Ebebiyin||GQ|242
Mont-Dore||NC|265
Tandai||SB|278
Kingstown||VC|307
Espargos||CV|251
Birkirkara||MT|294
Saint-Laurent-du-Maroni||GF|276
Calliaqua||VC|307
Noord||AW|297
Kourou||GF|276
Zhuojiacun||MO|166
Le Robert||MQ|268
Providenciales||TC|308
Mosta||MT|294
Massawa||ER|181
Victoria||SC|309
Sainte-Anne||GP|280
Sliema||MT|294
Nuku‘alofa||TO|310
Tsirang||BT|262
Maliana||TL|248
Suai||TL|248
Tanki Leendert||AW|297
Punākha||BT|262
Fort St. John||CA|311
Mandan||US|312
Assomada||CV|251
San Ignacio||BZ|274
Bandariba||CW|253
Yigo Village||GU|286
Andorra la Vella||AD|313
Sainte-Marie||MQ|268
Dalap-Uliga-Dorrit||MH|305
Mezcales||MX|314
Ponta Delgada||PT|315
Castries||LC|306
Charlotte Amalie||VI|283
Reykjanesbær||IS|254
Tamuning-Tumon-Harmon Village||GU|286
Le François||MQ|268
Herceg Novi||ME|229
Tadjoura||DJ|173
Pljevlja||ME|229
Dumbéa||NC|265
Akureyri||IS|254
Tutong||BN|275
Rémire-Montjoly||GF|276
Likisá||TL|248
Lelydorp||SR|234
Koungou||YT|279
Dudelange||LU|271
Budva||ME|229
Labattoir||YT|279
Luganville||VU|292
Killarney||BS|233
Broken Hill||AU|316
San Pedro||BZ|274
Aileu||TL|248
Fomboni||KM|272
Kaouéni||YT|279
Qormi||MT|294
Añisoc||GQ|242
Swift Current||CA|317
Roseau||DM|318
Aconibe||GQ|242
Saint Peter Port||GG|319
les Escaldes||AD|313
Anadyr||RU|320
Malango|Guadalcanal Province|SB|278
Jasper||US|321
Dzaoudzi||YT|279
West Bay||KY|299
Orange Walk||BZ|274
Santa Cruz||AW|297
Mangilao Village||GU|286
Ebaye||MH|322
San Jose Village||MP|284
Bodden Town||KY|299
Nuuk||GL|323
Brokopondo||SR|234
Pirae||PF|298
Mahina||PF|298
San Nicolas||AW|297
Koror||PW|324
Pemagatshel||BT|262
Weno||FM|325
Tarrafal||CV|251
Belmopan||BZ|274
Avarua||CK|326
Tórshavn||FO|327
Bandabou||CW|253
Bisee||LC|306
Basseterre||KN|328
Nieuw Nickerie||SR|234
West End||BS|233
Puerto Ayora||EC|329
Koror Town||PW|324
Channel Land||KY|299
Païta||NC|265
Tsimbeo||KM|272
Dennery||LC|306
Betio Village||KI|290
Anna Regina||GY|232
Midland Acres||KY|299
Meerzorg||SR|234
Domoni||KM|272
Meharrize||EH|238
Pago Pago||AS|330
Corriverton||GY|232
Basse-Terre||GP|280
Encamp||AD|313
Fuvahmulah||MV|261
Mariehamn||AX|331
Kralendijk||BQ|332
Wé||NC|265
Hithadhoo||MV|261
Malkerns||SZ|257
Tofol||FM|333
Vale Parish||GG|319
Kulhudhuffushi||MV|261
Palauli||WS|289
Serravalle||SM|334
Nhlangano||SZ|257
Saint Sampson||GG|319
Barrigada Village||GU|286
Sitka||US|335
Mhlume||SZ|257
Warwick Parish||BM|336
Cul de Sac||SX|337
Road Town||VG|338
Neves||ST|281
Menominee||US|339
Belvaux||LU|271
Schifflange||LU|271
St. Paul Parish||AG|282
St. George Parish||AG|282
Sant Julià de Lòria||AD|313
Lower Prince’s Quarter||SX|337
Tāfuna||AS|330
Vaitele||WS|289
Ramsey||IM|304
Sandys Parish||BM|336
Eratap||VU|292
Happy Valley-Goose Bay||CA|340
Saint George's||GD|341
Água Izé||ST|281
Iqaluit||CA|342
Colonia||FM|325
St. Mary Parish||AG|282
Devonshire Parish||BM|336
Hanga Roa||CL|343
Cascade||SC|309
Tell City||US|344
la Massana||AD|313
Noro||SB|278
Dogana||SM|334
Valdragone||SM|334
Palikir||FM|345
Valletta||MT|294
Laborie||LC|306
Folha Fede||ST|281
Asau||WS|289
Southampton Parish||BM|336
Mele||VU|292
Borgo Maggiore||SM|334
Ytterby||AX|331
Thinadhoo||MV|261
Grand-Case||MF|346
Funafuti||TV|347
Perseverance||SC|309
Saint-Pierre||PM|348
Bikenibeu Village||KI|290
Concordia||MF|346
Monticello||US|349
Kolonia||FM|345
Koolbaai||SX|337
Schaan||LI|350
Gustavia||BL|351
Hamilton Parish||BM|336
Yomala||AX|331
St. Michiel||CW|253
Marigot||MF|346
Creston||CA|352
Little Bay||SX|337
St Lawrence||JE|302
Tutu||VI|283
Peel||IM|304
St. Peter Parish||AG|282
Triesen||LI|350
Sisimiut||GL|323
Santa Rosa||CW|253
Vaduz||LI|350
White Hill||BB|263
Baie Sainte Anne||SC|309
Klaksvík||FO|327
Georgetown||SH|353
Nu‘uuli||AS|330
Baie Lazare||SC|309
Hoyvík||FO|327
Riboque||ST|281
Balzers||LI|350
Mulifanua||WS|289
San Marino||SM|334
Eschen||LI|350
Ilulissat||GL|323
Leone||AS|330
Upper Prince’s Quarter||SX|337
Windsor Park||NZ|354
Eton||VU|292
Saint-Augustin||CA|355
St Martin||JE|302
Teaoraereke Village||KI|290
Mu‘a||TO|310
Neiafu||TO|310
Dorp Antriol||BQ|332
Nome||US|356
Spanish Town||VG|338
Cockburn Town||TC|308
Jomala||AX|331
Speightstown||BB|263
Portsmouth||DM|318
Knox||US|357
Five Cays Settlement||TC|308
Port Erin||IM|304
Sandy Ground||MF|346
Dorp Nikiboko||BQ|332
Haveluloto||TO|310
Tofoa-Koloua||TO|310
Beulah||US|358
Quartier d’Orléans||MF|346
Gouyave||GD|341
Trinity||JE|302
Inuvik||CA|359
Qaqortoq||GL|323
Wheeland||TC|308
Faleniu||AS|330
Vila dos Remédios||BR|360
Sandy Point Town||KN|328
Castletown||IM|304
Garapan||MP|284
Saint John||JE|302
Aasiaat||GL|323
Downtown||IO|361
Rankin Inlet||CA|362
Fig Tree||KN|328
Edinburgh of the Seven Seas||SH|353
Upper Hell's Gate||BQ|332
Bairiki Village||KI|290
Atikokan||CA|363
Cruz Bay||VI|283
Marigot||DM|318
Tjudö||AX|331
Fort Nelson||CA|364
Berekua||DM|318
Market Shop||KN|328
Argir||FO|327
Grenville||GD|341
Saint Paul’s||KN|328
Winamac||US|365
Grand Roy||GD|341
Arijejen||NR|366
Mahaut||DM|318
Longyearbyen||SJ|367
Petersburg||US|368
The Bight Settlements||TC|308
Oistins||BB|263
Victoria||GD|341
Stanley||FK|369
Arno||MH|305
The Valley||AI|370
Saint Pierre du Bois Parish||GG|319
Ciudad de la Paz||GQ|242
Diamond||VC|307
Tabwakea Village||KI|371
Dorp Rincon||BQ|332
Redemption||VC|307
Christiansted||VI|283
Denigomodu||NR|366
Bathsheba||BB|263
Atuona||PF|372
Cambridge Bay||CA|373
Georgetown||VC|307
Vevay||US|374
Forest Parish||GG|319
Laura||MH|305
Fuglafjørður||FO|327
Büsingen||DE|375
Metlakatla||US|376
Ngerbeched Hamlet||PW|324
Menen||NR|366
Philipsburg||SX|337
Ngerchemai Hamlet||PW|324
Dawson City||CA|377
Flying Fish Cove||CX|378
Chalan Piao village||MP|284
Yangor||NR|366
Mata-Utu||WF|379
Miquelon||PM|348
Fananganan village||MP|284
Rikitea||PF|380
Yaren||NR|366
Hagåtña||GU|286
Ngermid Hamlet||PW|324
Half Tree Hollow||SH|353
Matavera||CK|326
Seabreeze village||IO|361
Brades||MS|381
Blowing Point Village||AI|370
St. Paul's||SH|353
Hamilton||BM|336
Kingston||NF|382
Vatican City||VA|383
Marengo||US|384
Longwood||SH|353
East End Village||AI|370
Yakutat||US|385
Qaanaaq||GL|386
Jamestown||SH|353
Sandy Hill||AI|370
Alele||WF|379
Falaleu||WF|379
Alofi||NU|387
Utufua||WF|379
Liku||WF|379
Lookout||MS|381
Savave Village||TV|347
Center||US|388
Nukunonu||TK|389
Catalan Bay||GI|303
Atafu Village||TK|389
Motufoua School||TV|347
Tanrake Village||TV|347
Sandy Ground Village||AI|370
Toga Village||TV|347
West Island||CC|390
Fale old settlement||TK|389
Adamstown||PN|391
Port-aux-Français||TF|392
Olonkinbyen||SJ|367
Grytviken||GS|393
Casey||AQ|394
Davis||AQ|395
DumontDUrville||AQ|396
Mawson||AQ|397
McMurdo||AQ|398
Palmer||AQ|399
Rothera||AQ|400
Syowa||AQ|401
Troll||AQ|402
Vostok||AQ|403
Macquarie||AU|404
Eucla||AU|405
Lindeman||AU|406
Lord Howe||AU|407
Resolute||CA|408
Danmarkshavn||GL|409
Scoresbysund||GL|410
Kanton||KI|411
Saint Peters||MS|381
Plymouth||MS|381
Ngerulmud||PW|324
Khandyga||RU|412
Srednekolymsk||RU|413
Ust-Nera||RU|414
Midway||UM|415
Wake||UM|416
Adak||US|417`.split('\n').map((line) => {
  const [name, region, country, zone] = line.split('|');
  return { name, region, country, timeZone: timeZones[zone] };
});
