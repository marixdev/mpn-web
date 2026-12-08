---
title: Mga User
description: Gumawa ng mga panel account para sa ibang tao at piliin kung aling mga website ang maaaring tingnan, pamahalaan o ganap na kontrolin ng bawat isa.
---

![The Users page](../../../../assets/screenshots/en/users.png)

Ang pahina ng **Users** ay gumagawa ng mga account na ginagamit ng ibang tao para mag-sign in sa panel. Ang isang user ay nakakakita lamang ng mga website na ibinigay sa kanila, at sa bawat website ay magagawa lamang nila ang pinahihintulutan ng kanilang role. Ang administrator account na ginawa mo sa [first-run setup](/fil/setup/) ay wala sa listahang ito at laging may buong access.

## Mga Role

Ang bawat website na ibinigay sa isang user ay may isa sa tatlong role. Kasama sa bawat role ang lahat ng magagawa ng naunang role.

| Role | Ano ang magagawa ng user sa website na iyon |
|---|---|
| **View** | Nakikita ang mga pahina, file, backup, log at aktibidad ng website. Walang binabago. |
| **Manage** | Nagbabago rin ng mga file, database, cron job, [background services](/fil/websites/background/), WordPress at email. |
| **Full** | Nagbabago rin ng SSL, ng vHost at ng SSH, nagbubukas ng terminal at nagre-restore ng mga backup. |

Ang mga pahinang para sa buong server, gaya ng Firewall, Services, Security, Users at Update, ay nananatili sa administrator.

## Pagdaragdag ng user

1. Buksan ang **Add a user**.
2. Maglagay ng **User name**: maliliit na titik, numero, `-` at `_`, na nagsisimula sa titik.
3. Ilagay ang **Password** nang dalawang beses. Dapat itong hindi bababa sa 12 character.
4. I-click ang **Add user**.

Ipinapakita ng badge sa kanang itaas kung ilang user ang mayroon at ang pinakamataas na pinapayagan.

## Pagbabago ng user

I-click ang **Settings** sa hanay ng user.

- **Websites and roles**: piliin ang **No access**, **View**, **Manage** o **Full** para sa bawat website, pagkatapos ay i-click ang **Save websites**.
- **Sign-in**: ang **Set new password** ay nagbibigay sa user ng bagong password.
- **Access**: ang **Disable** ay pumipigil sa user na mag-sign in nang hindi inaalis ang account. Ang **Allow database browser** ay nagpapahintulot sa user na buksan ang database browser para sa kanilang mga website. Kapag ito ay in-off, magtatapos ang mga panel session ng user. Ang database browser window na nakabukas na ay patuloy na gagana hanggang mag-expire ang pansamantalang database login nito, 30 minuto matapos itong buksan.
- **Remove user**: i-type ang user name para kumpirmahin, pagkatapos ay i-click ang **Remove user**.

Ang bawat ginagawa ng isang user ay naitatala sa [activity log](/fil/activity/) sa ilalim ng kanilang pangalan.
