# Приложение А — состав и связи контрольной базы

> Материал из [Meet_Reference_v4.md](../archive/Meet_Reference_v4.md). Исходные формулировки и номера разделов сохранены. Этот документ является тематическим разделом, а не новым универсальным регламентом.

<a id="schema"></a>

## Приложение А. Состав и связи контрольной базы

В каждой строке поля перечислены в порядке хранения. Длина короткого текста указана в символах. Целое и длинное целое занимают 2 и 4 байта соответственно. Восклицательный знак у обозначения поля указывает на обязательное значение по схеме. Физические связи вынесены в отдельную таблицу.


| Таблица | Поля по порядку |
| --- | --- |
| AGEGROUP | AGEGROUPID! длинное целое, SWIMEVENTID длинное целое, AGEBYTOTAL текст 1, AGEMAX целое, AGEMIN целое, CODE текст 10, FORCEPRELIM текст 1, GENDER целое, HEATCOUNT целое, NAME текст 50, SCORETYPE целое, SORTCODE длинное целое, USEFORMEDALS текст 1, WINNERTITLE текст 100, ALLOFFICIAL текст 1, RESULTCOUNT целое, FASTHEATCOUNT целое, LEVELMAX текст 5, LEVELMIN текст 5, NATIONALITY текст 3, HANDICAPS текст 100, USEFORSCORING текст 1, CLUBIDS длинный текст, NATIONREGIONS длинный текст, SWIMLEVELS текст 255, AGEMAX2 целое, AGEMIN2 целое, EXTERNALID текст 40, HEATQUALIPRIORITY текст 50, SEEDWITHTSONLY текст 1, ATHLETESTATUSES длинное целое, FOREIGNCOUNT целое, FINALSEEDTYPE целое, AFINAL8LANES текст 1, AGEGROUPGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| ATHLETE | ATHLETEID! длинное целое, BIRTHDATE дата/время, CLUBID длинное целое, FIRSTNAME текст 30, FIRSTNAME_UPPER текст 5, GENDER целое, LASTNAME текст 50, LASTNAME_UPPER текст 10, NAMEPREFIX текст 20, LICENSE текст 20, NATION текст 3, EXTERNALID текст 40, HANDICAPEX текст 20, FIRSTNAMEEN текст 30, LASTNAMEEN текст 50, HANDICAPS целое, HANDICAPSB целое, HANDICAPSM целое, SWRID длинное целое, SWIMLEVEL текст 10, SDMSID длинное целое, DOMICILE текст 50, SWRHASHKEY длинное целое, STATUS длинное целое, CLUBCODE2 текст 10, COACHNAME текст 80, SCHOOLYEAR текст 10, MIDDLENAME текст 50, MIDDLENAMEEN текст 50, ATHLETEGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| BIOGRAPHY | BIOGRAPHYID! длинное целое, XMLDATA длинный текст, IMAGEFORMAT целое, PICTURE OLE |
| BSGLOBAL | NAME! текст 50, DATA длинный текст |
| BSPICTURE | BSPICTUREID! длинное целое, CODE текст 100, COMMENT текст 255, IMAGEFORMAT длинное целое, PICTURE OLE, HEIGHT длинное целое, WIDTH длинное целое |
| BSSWKATALOGITEM | BSSWKATALOGITEMID! длинное целое, CODE текст 10, ITEMID целое, KATALOGID длинное целое, LENEXCODE текст 10, NAME текст 250, SORTCODE целое |
| BSUIDTABLE | NAME! текст 100, LASTUID длинное целое |
| CLUB | CLUBID! длинное целое, CLUBTYPE целое, CODE текст 10, CONTACTNAME текст 50, CONTACTCITY текст 30, CONTACTCOUNTRY текст 2, CONTACTEMAIL текст 50, CONTACTFAX текст 20, CONTACTINTERNET текст 150, CONTACTPHONE текст 20, CONTACTSTATE текст 5, CONTACTSTREET текст 50, CONTACTSTREET2 текст 50, CONTACTZIP текст 10, LONGCODE текст 20, NAME текст 80, NATION текст 3, REGION текст 10, SHORTNAME текст 30, TEAMNUMBER целое, NAMEEN текст 80, SHORTNAMEEN текст 30, SWRID длинное целое, ENTRYCLUBID длинное целое, ENTRYEMAILS текст 255, BONUSPOINTS длинное целое, EXTERNALID текст 40, CLUBGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| COACH | COACHID! длинное целое, CLUBID длинное целое, FIRSTNAME текст 30, FIRSTNAME_UPPER текст 5, GENDER целое, LASTNAME текст 50, LASTNAME_UPPER текст 10, NAMEPREFIX текст 20, CONTACTCITY текст 30, CONTACTCOUNTRY текст 2, CONTACTEMAIL текст 50, CONTACTFAX текст 20, CONTACTPHONE текст 20, CONTACTSTATE текст 5, CONTACTSTREET текст 50, CONTACTSTREET2 текст 50, CONTACTZIP текст 10, COACHTYPE целое, NATION текст 3, LICENSE текст 20, COACHGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| DSQITEM | DSQITEMID! длинное целое, CODE текст 10, LENEXCODE текст 10, NAME текст 250, OPTIONS текст 5, SORTCODE целое |
| EVENTRECORD | EVENTRECORDID! длинное целое, SWIMEVENTID длинное целое, LISTID длинное целое, COMMENT текст 50, FINE двойная точность, MARKER текст 8, ONRESULTLIST текст 1, ONSTARTLIST текст 1, SORTCODE длинное целое |
| HEAT | HEATID! длинное целое, AGEGROUPID длинное целое, AGEGROUPORDER длинное целое, DAYTIME дата/время, FINALCODE текст 2, HEATNUMBER целое, SORTCODE длинное целое, SWIMEVENTID длинное целое, RACESTATUS целое, REMARKS длинный текст, NAME текст 50, SEEDEVENTID длинное целое, CODE текст 10, RESERVECOUNT целое, FOREIGNCOUNT целое |
| JUDGE | JUDGEID! длинное целое, JUDGENUMBER целое, OFFICIALID длинное целое, JUDGEROLE целое, REMARKS текст 100, SORTCODE длинное целое, SWIMSESSIONID длинное целое |
| OFFICIAL | OFFICIALID! длинное целое, CLUBID длинное целое, FIRSTNAME текст 30, FIRSTNAME_UPPER текст 5, GENDER целое, LASTNAME текст 50, LASTNAME_UPPER текст 10, NAMEPREFIX текст 20, CONTACTCITY текст 30, CONTACTCOUNTRY текст 2, CONTACTEMAIL текст 50, CONTACTFAX текст 20, CONTACTPHONE текст 20, CONTACTSTATE текст 5, CONTACTSTREET текст 50, CONTACTSTREET2 текст 50, CONTACTZIP текст 10, GRADE текст 20, LICENSE текст 20, OFFICIALGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| RANKING | RANKINGID! длинное целое, COURSE целое, GENDER целое, RANKINGGROUPID длинное целое, SWIMSTYLEID длинное целое |
| RANKINGATHLETE | RANKINGATHLETEID! длинное целое, ATHLETEID длинное целое, BIRTHDATE дата/время, FIRSTNAME текст 30, GENDER целое, LASTNAME текст 50, MIDDLENAME текст 50, NAMEPREFIX текст 20, NATION текст 3, SWRID длинное целое |
| RANKINGCLUB | RANKINGCLUBID! длинное целое, CLUBID длинное целое, CODE текст 10, NAME текст 80, NATION текст 3, REGION текст 10, SWRID длинное целое |
| RANKINGGROUP | RANKINGGROUPID! длинное целое, AGEMAX целое, AGEMIN целое, AUTOUPDATE текст 1, LASTINFO текст 100, LASTUPDATE дата/время, RANKINGCLUBID длинное целое, RANKINGTYPE целое, SEASON целое, CODE текст 20, UPDATEMODE целое |
| RANKINGITEM | RANKINGITEMID! длинное целое, MEETCITY текст 30, MEETDATE дата/время, MEETNAME текст 100, MEETNATION текст 3, RANKINGID длинное целое, RANKINGATHLETEID длинное целое, RANKINGCLUBID длинное целое, RESULTID длинное целое, SWIMEVENTID длинное целое, SWIMTIME длинное целое |
| RECORD | RECORDID! длинное целое, RECORDLISTID длинное целое, RECORDAGEGROUPID длинное целое, BIRTHDATE дата/время, CLUBCODE текст 10, CLUBNAME текст 80, CLUBNATION текст 3, COURSE целое, FIRSTNAME текст 30, GENDER целое, LASTNAME текст 50, MEETCITY текст 30, MEETDATE дата/время, MEETNAME текст 100, MEETNATION текст 3, NAMEPREFIX текст 20, SWIMSTYLEID длинное целое, SWIMTIME длинное целое, SWIMEVENTID длинное целое, RESULTID длинное целое, HANDICAP целое, AGEGROUP длинное целое |
| RECORDAGEGROUP | RECORDAGEGROUPID! длинное целое, AGEMAX целое, AGEMIN целое, AGETYPE целое |
| RECORDLIST | RECORDLISTID! длинное целое, CODE текст 20, LENEXCODE текст 20, NAME текст 100, SHORTNAME текст 40, SORTCODE длинное целое, UPDATEMODE целое, NATIONREGION текст 20, AGEGROUPS текст 255, SPLASHMECODE текст 10, AGECACLTYPE целое |
| RECORDLISTAGEGROUP | RECORDLISTID длинное целое, RECORDAGEGROUPID длинное целое |
| RECORDPOSITION | BIRTHDATE дата/время, FIRSTNAME текст 30, GENDER целое, LASTNAME текст 50, NAMEPREFIX текст 20, RECORDID длинное целое, RELAYNUMBER целое |
| RECORDSPLIT | RECORDID! длинное целое, DISTANCE! целое, SWIMTIME длинное целое |
| RELAY | RELAYID! длинное целое, AGEMAX целое, AGEMIN целое, AGETOTAL целое, ATHLETES длинное целое, CLUBID длинное целое, GENDER целое, NAME текст 100, RELAYCODE длинное целое, TEAMNUMBER целое, AGEGROUPID длинное целое, BACKUPTIME1 длинное целое, BACKUPTIME2 длинное целое, BACKUPTIME3 длинное целое, COMMENT текст 250, DSQITEMID длинное целое, DSQDAYTIME дата/время, ENTRYTIME длинное целое, FINALFIX текст 1, FINISHJUDGE целое, HEATID длинное целое, INFOCODE текст 5, LANE целое, QTCITY текст 30, QTCOURSE целое, QTDATE дата/время, QTNAME текст 100, QTNATION текст 3, QUALCODE текст 2, REACTIONTIME целое, RESULTSTATUS целое, SWIMEVENTID длинное целое, SWIMTIME длинное целое, DSQNUMBER целое, LATEENTRY текст 1, MPOINTS целое, BONUSENTRY текст 1, QTTIME длинное целое, ENTRYCOURSE целое, DSQNOTIFIED текст 1, PADTIME длинное целое, USETIMETYPE целое, DSQOFFICIALID длинное целое, RESERVECODE текст 20, NOADVANCE текст 1, OFFICIALSPLITS текст 100, TIMING целое, QTTIMING целое, RELAYGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| RELAYPOSITION | ATHLETEID длинное целое, REACTIONTIME целое, RELAYID длинное целое, RELAYNUMBER целое, RESULTSTATUS целое, QTCITY текст 30, QTCOURSE целое, QTDATE дата/время, QTNAME текст 100, QTNATION текст 3, QTTIME длинное целое, QTISLAP текст 1, QTTIMING целое |
| RELAYSPLIT | RELAYID! длинное целое, DISTANCE! целое, SWIMTIME длинное целое |
| RESULTPLACE | AGEGROUPID! длинное целое, SORTCODE! целое, RESULTID длинное целое, PLACE целое, FJEFFECTIVE целое |
| RESULTPOINTSCORE | RESULTID длинное целое, POINTSCOREID длинное целое |
| SPLASHMEMESSAGE | SPLASHMEMESSAGEID! длинное целое, DATA длинный текст, EMAIL текст 60, HANDLED текст 1, MODIFIED дата/время, TYP целое, DESTINATION длинное целое, SWRID длинное целое |
| SPLIT | SWIMRESULTID! длинное целое, DISTANCE! целое, SWIMTIME длинное целое |
| SWIMEVENT | SWIMEVENTID! длинное целое, SWIMSESSIONID длинное целое, COMMENT длинный текст, DAYTIME дата/время, DURATION дата/время, EVENTNUMBER целое, FEE двойная точность, FINALORDER целое, GENDER целое, MAXENTRIES целое, QUALBYPLACE целое, SPONSOR текст 50, SORTCODE длинное целое, PREVEVENTID длинное целое, ROUND целое, SWIMSTYLEID длинное целое, SEEDINGGLOBAL текст 1, TWOPERLANE текст 1, SINGLEHEATS целое, ENTRYTIMECONVERSION целое, ENTRYTIMEPERCENT целое, PFINEIGNORE текст 1, SEEDEXHLAST текст 1, SEEDBONUSLAST текст 1, LYTENTRYLIST длинное целое, LYTSTARTLIST длинное целое, LYTRESULT2COLUMN длинное целое, LYTRESULT2SPLIT длинное целое, LYTRESULT4SPLIT длинное целое, LYTRESULTNOSPLIT длинное целое, LYTRESULTHTML длинное целое, MASTERS текст 1, LANEMAX целое, SEEDLATEENTRYLAST текст 1, EXTERNALID текст 40, SPLASHMECANEDIT текст 1, ROUNDNAME текст 50, COMBINEAGEGROUPS текст 1, ROUNDONE текст 20, INTERNALEVENT текст 1, SWIMEVENTGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1, STARTTIMEEFF дата/время, OFFICIALAT дата/время, REVISED дата/время |
| SWIMRESULT | SWIMRESULTID! длинное целое, ATHLETEID длинное целое, AGEGROUPID длинное целое, BACKUPTIME1 длинное целое, BACKUPTIME2 длинное целое, BACKUPTIME3 длинное целое, COMMENT текст 250, DSQITEMID длинное целое, DSQDAYTIME дата/время, ENTRYTIME длинное целое, FINALFIX текст 1, FINISHJUDGE целое, HEATID длинное целое, INFOCODE текст 5, LANE целое, QTCITY текст 30, QTCOURSE целое, QTDATE дата/время, QTNAME текст 100, QTNATION текст 3, QUALCODE текст 2, REACTIONTIME целое, RESULTSTATUS целое, SWIMEVENTID длинное целое, SWIMTIME длинное целое, DSQNUMBER целое, LATEENTRY текст 1, MPOINTS целое, BONUSENTRY текст 1, QTTIME длинное целое, ENTRYCOURSE целое, SWRABESTID длинное целое, SWRABESTTIME длинное целое, SWRSBESTID длинное целое, SWRSBESTTIME длинное целое, DSQNOTIFIED текст 1, PADTIME длинное целое, USETIMETYPE целое, DSQOFFICIALID длинное целое, RESERVECODE текст 20, NOADVANCE текст 1, OFFICIALSPLITS текст 100, TIMING целое, QTTIMING целое, SWIMRESULTGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| SWIMSESSION | SWIMSESSIONID! длинное целое, COURSE целое, DAYTIME дата/время, LANEMIN целое, LANEMAX целое, NAME текст 100, OFFICIALMEETING дата/время, POOLGLOBAL текст 1, POOLTYPE целое, REMARKS длинный текст, REMARKSJURY длинный текст, SESSIONNUMBER целое, STARTDATE дата/время, TIMING целое, TLMEETING дата/время, WARMUPFROM дата/время, WARMUPUNTIL дата/время, TOUCHPADMODE целое, MAXENTRIESATHLETE целое, MAXENTRIESRELAY целое, FOLLOWING текст 1, FEEATHLETE двойная точность, ENDTIME дата/время, ROUNDTOTENTHS текст 1, LANESBYPLACE текст 100, SWIMSESSIONGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| SWIMSTYLE | SWIMSTYLEID! длинное целое, CODE текст 10, DISTANCE целое, NAME текст 50, RELAYCOUNT целое, STROKE целое, SORTCODE длинное целое, TECHNIQUE целое, UNIQUEID целое, SWIMSTYLEGUID текст 36, SYNCMODIFIED длинное целое, ISDIRTY текст 1 |
| SYNCDELETE | SYNCDELETEID! длинное целое, TABLENAME текст 50, ITEMGUID текст 36 |
| TIMESTANDARD | TIMESTANDARDLISTID! длинное целое, SWIMSTYLEID! длинное целое, SWIMTIME длинное целое |
| TIMESTANDARDLIST | TIMESTANDARDLISTID! длинное целое, AGEMAX целое, AGEMIN целое, COURSE целое, GENDER целое, NAME текст 50, STANDARDTYPE целое, NATION текст 3, CODE текст 5, HANDICAP целое, TSLGROUP длинное целое |
| TIMINGDATA | TIMINGDATAID! длинное целое, SWIMSESSIONID длинное целое, EVENTNUMBER целое, DNSBITS текст 3, HEATNUMBER целое, LANE целое, LAP целое, MODIFIED дата/время, PLACE целое, DATATYPE целое, INSTANCENUMBER целое, HEATID целое, SWIMTIME длинное целое, EVENTNUMBEREX текст 8, HEATNUMBEREX целое |

### Ключи и индексы

В столбце признаков перечислены включённые свойства. Стрелка вниз означает убывание, прочие поля сортируются по возрастанию.

| Таблица | Индекс | Поля | Признаки |
| --- | --- | --- | --- |
| AGEGROUP | PK_AGEGROUP | AGEGROUPID | первичный, уникальный, обязательный |
| ATHLETE | IX_ATHLETE_FIRSTNAME | FIRSTNAME_UPPER | обычный |
| ATHLETE | IX_ATHLETE_LASTNAME | LASTNAME_UPPER | обычный |
| ATHLETE | PK_ATHLETE | ATHLETEID | первичный, уникальный, обязательный |
| BIOGRAPHY | PK_BIOGRAPHY | BIOGRAPHYID | первичный, уникальный, обязательный |
| BSGLOBAL | PK_BSGLOBAL | NAME | первичный, уникальный, обязательный |
| BSPICTURE | PK_BSPICTURE | BSPICTUREID | первичный, уникальный, обязательный |
| BSSWKATALOGITEM | IX_BSSWKATALOGITEM_KATALOG | KATALOGID, ITEMID | обычный |
| BSSWKATALOGITEM | PK_BSSWKATALOGITEM | BSSWKATALOGITEMID | первичный, уникальный, обязательный |
| BSUIDTABLE | PK_BSUIDTABLE | NAME | первичный, уникальный, обязательный |
| CLUB | PK_CLUB | CLUBID | первичный, уникальный, обязательный |
| COACH | PK_COACH | COACHID | первичный, уникальный, обязательный |
| DSQITEM | PK_DSQITEM | DSQITEMID | первичный, уникальный, обязательный |
| EVENTRECORD | PK_EVENTRECORD | EVENTRECORDID | первичный, уникальный, обязательный |
| HEAT | PK_HEAT | HEATID | первичный, уникальный, обязательный |
| JUDGE | PK_JUDGE | JUDGEID | первичный, уникальный, обязательный |
| OFFICIAL | PK_OFFICIAL | OFFICIALID | первичный, уникальный, обязательный |
| RANKING | PK_RANKING | RANKINGID | первичный, уникальный, обязательный |
| RANKINGATHLETE | PK_RANKINGATHLETE | RANKINGATHLETEID | первичный, уникальный, обязательный |
| RANKINGCLUB | PK_RANKINGCLUB | RANKINGCLUBID | первичный, уникальный, обязательный |
| RANKINGGROUP | PK_RANKINGGROUP | RANKINGGROUPID | первичный, уникальный, обязательный |
| RANKINGITEM | PK_RANKINGITEM | RANKINGITEMID | первичный, уникальный, обязательный |
| RECORD | IX_RECORD_SWIMSTYLE | RECORDLISTID, SWIMSTYLEID, COURSE | обычный |
| RECORD | PK_RECORD | RECORDID | первичный, уникальный, обязательный |
| RECORDAGEGROUP | PK_RECORDAGEGROUP | RECORDAGEGROUPID | первичный, уникальный, обязательный |
| RECORDLIST | PK_RECORDLIST | RECORDLISTID | первичный, уникальный, обязательный |
| RECORDSPLIT | PK_RECORDSPLIT | RECORDID, DISTANCE | первичный, уникальный, обязательный |
| RELAY | PK_RELAY | RELAYID | первичный, уникальный, обязательный |
| RELAYSPLIT | PK_RELAYSPLIT | RELAYID, DISTANCE | первичный, уникальный, обязательный |
| RESULTPLACE | PK_RESULTPLACE | AGEGROUPID, SORTCODE | первичный, уникальный, обязательный |
| SPLASHMEMESSAGE | IX_SPLASHMEMESSAGE_MODIFIED | MODIFIED ↓ | обычный |
| SPLASHMEMESSAGE | PK_SPLASHMEMESSAGE | SPLASHMEMESSAGEID | первичный, уникальный, обязательный |
| SPLASHMEMESSAGE | IX_SPLASHMEMESSAGE_SWRID | SWRID | обычный |
| SPLIT | PK_SPLIT | SWIMRESULTID, DISTANCE | первичный, уникальный, обязательный |
| SWIMEVENT | PK_SWIMEVENT | SWIMEVENTID | первичный, уникальный, обязательный |
| SWIMRESULT | PK_SWIMRESULT | SWIMRESULTID | первичный, уникальный, обязательный |
| SWIMSESSION | PK_SWIMSESSION | SWIMSESSIONID | первичный, уникальный, обязательный |
| SWIMSTYLE | PK_SWIMSTYLE | SWIMSTYLEID | первичный, уникальный, обязательный |
| SYNCDELETE | PK_SYNCDELETE | SYNCDELETEID | первичный, уникальный, обязательный |
| TIMESTANDARD | PK_TIMESTANDARD | TIMESTANDARDLISTID, SWIMSTYLEID | первичный, уникальный, обязательный |
| TIMESTANDARDLIST | PK_TIMESTANDARDLIST | TIMESTANDARDLISTID | первичный, уникальный, обязательный |
| TIMINGDATA | PK_TIMINGDATA | TIMINGDATAID | первичный, уникальный, обязательный |

### Физические связи

В этом профиле для всех связей включена ссылочная целостность, каскадное обновление выключено.

| Имя | Родитель | Дочернее поле | Каскадное удаление |
| --- | --- | --- | --- |
| FK_AGEGROUP_SWIMEVENT | SWIMEVENT.SWIMEVENTID | AGEGROUP.SWIMEVENTID | да |
| FK_ATHLETE_CLUB | CLUB.CLUBID | ATHLETE.CLUBID | нет |
| FK_EVENTRECORD_SWIMEVENT | SWIMEVENT.SWIMEVENTID | EVENTRECORD.SWIMEVENTID | да |
| FK_HEAT_SWIMEVENT | SWIMEVENT.SWIMEVENTID | HEAT.SWIMEVENTID | да |
| FK_JUDGE_OFFICIAL | OFFICIAL.OFFICIALID | JUDGE.OFFICIALID | нет |
| FK_JUDGE_SWIMSESSION | SWIMSESSION.SWIMSESSIONID | JUDGE.SWIMSESSIONID | да |
| FK_OFFICIAL_CLUB | CLUB.CLUBID | OFFICIAL.CLUBID | нет |
| FK_RANKING_RGROUP | RANKINGGROUP.RANKINGGROUPID | RANKING.RANKINGGROUPID | да |
| FK_RATHLETE_ATHLETE | ATHLETE.ATHLETEID | RANKINGATHLETE.ATHLETEID | нет |
| FK_RCLUB_CLUB | CLUB.CLUBID | RANKINGCLUB.CLUBID | нет |
| FK_RECORD_AGEGROUP | RECORDAGEGROUP.RECORDAGEGROUPID | RECORD.RECORDAGEGROUPID | да |
| FK_RECORD_RECORDLIST | RECORDLIST.RECORDLISTID | RECORD.RECORDLISTID | да |
| FK_RECORD_SWIMSTYLE | SWIMSTYLE.SWIMSTYLEID | RECORD.SWIMSTYLEID | нет |
| FK_RECORDPOSITION_RECORD | RECORD.RECORDID | RECORDPOSITION.RECORDID | да |
| FK_RECORDSPLIT_RECORD | RECORD.RECORDID | RECORDSPLIT.RECORDID | да |
| FK_RELAY_CLUB | CLUB.CLUBID | RELAY.CLUBID | нет |
| FK_RELAY_SWIMEVENT | SWIMEVENT.SWIMEVENTID | RELAY.SWIMEVENTID | да |
| FK_RELAYPOSITION_ATHLETE | ATHLETE.ATHLETEID | RELAYPOSITION.ATHLETEID | нет |
| FK_RELAYPOSITION_RELAY | RELAY.RELAYID | RELAYPOSITION.RELAYID | да |
| FK_RELAYSPLIT_RELAY | RELAY.RELAYID | RELAYSPLIT.RELAYID | да |
| FK_RESULTPLACE_AGEGROUP | AGEGROUP.AGEGROUPID | RESULTPLACE.AGEGROUPID | да |
| FK_RGROUP_RCLUB | RANKINGCLUB.RANKINGCLUBID | RANKINGGROUP.RANKINGCLUBID | нет |
| FK_RITEM_RANKING | RANKING.RANKINGID | RANKINGITEM.RANKINGID | да |
| FK_RITEM_RATHLETE | RANKINGATHLETE.RANKINGATHLETEID | RANKINGITEM.RANKINGATHLETEID | нет |
| FK_RITEM_RCLUB | RANKINGCLUB.RANKINGCLUBID | RANKINGITEM.RANKINGCLUBID | нет |
| FK_RLAGEGROUP_AGEGROUP | RECORDAGEGROUP.RECORDAGEGROUPID | RECORDLISTAGEGROUP.RECORDAGEGROUPID | да |
| FK_RLAGEGROUP_RECORDLIST | RECORDLIST.RECORDLISTID | RECORDLISTAGEGROUP.RECORDLISTID | да |
| FK_SPLIT_SWIMRESULT | SWIMRESULT.SWIMRESULTID | SPLIT.SWIMRESULTID | да |
| FK_SWIMEVENT_SWIMSESSION | SWIMSESSION.SWIMSESSIONID | SWIMEVENT.SWIMSESSIONID | да |
| FK_SWIMEVENT_SWIMSTYLE | SWIMSTYLE.SWIMSTYLEID | SWIMEVENT.SWIMSTYLEID | нет |
| FK_SWIMRESULT_ATHLETE | ATHLETE.ATHLETEID | SWIMRESULT.ATHLETEID | да |
| FK_SWIMRESULT_SWIMEVENT | SWIMEVENT.SWIMEVENTID | SWIMRESULT.SWIMEVENTID | да |
| FK_TIMESTANDARD_LIST | TIMESTANDARDLIST.TIMESTANDARDLISTID | TIMESTANDARD.TIMESTANDARDLISTID | да |
| FK_TIMESTANDARD_SWIMSTYLE | SWIMSTYLE.SWIMSTYLEID | TIMESTANDARD.SWIMSTYLEID | нет |
| FK_TIMINGDATA_SWIMSESSION | SWIMSESSION.SWIMSESSIONID | TIMINGDATA.SWIMSESSIONID | да |
