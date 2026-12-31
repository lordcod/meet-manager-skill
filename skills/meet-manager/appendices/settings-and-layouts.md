# Приложение Б — настройки и макеты контрольного старта

> Материал из [Meet_Reference_v4.md](../archive/Meet_Reference_v4.md). Исходные формулировки и номера разделов сохранены. Этот документ является тематическим разделом, а не новым универсальным регламентом.

<a id="settings"></a>

## Приложение Б. Начальные значения и макеты

### Образцы строк

Показаны заполненные поля первой записи каждого объекта. Остальные поля в этой строке пусты. Образцы результатов, заплывов и участников служат только для проверки. При подготовке пустой программы их не добавлять. Времена в SPLIT накопительные. Для показанного результата вторая отсечка на 100 м равна 71000 мс. Поля первой сессии, группы и заявки связаны между собой. Строки места и заплыва выбраны для этой же заявки.

**SWIMSESSION**

| Поле          | Значение         |
| ------------- | ---------------- |
| COURSE        | 2                |
| POOLGLOBAL    | T                |
| TIMING        | 1                |
| TOUCHPADMODE  | 1                |
| FOLLOWING     | F                |
| FEEATHLETE    | 0.0              |
| ROUNDTOTENTHS | F                |
| ISDIRTY       | F                |
| SWIMSESSIONID | 90587            |
| SESSIONNUMBER | 1                |
| STARTDATE     | 2026-12-20T00:00 |
| DAYTIME       | 1000-01-01T09:00 |
| LANEMIN       | 1                |
| LANEMAX       | 6                |


**SWIMEVENT**

| Поле                | Значение |
| ------------------- | -------- |
| FEE                 | 0.0      |
| FINALORDER          | 1        |
| PREVEVENTID         | -1       |
| ROUND               | 1        |
| SEEDINGGLOBAL       | T        |
| TWOPERLANE          | F        |
| ENTRYTIMECONVERSION | 2        |
| ENTRYTIMEPERCENT    | 0        |
| PFINEIGNORE         | F        |
| SEEDEXHLAST         | F        |
| SEEDBONUSLAST       | F        |
| MASTERS             | F        |
| SEEDLATEENTRYLAST   | F        |
| SPLASHMECANEDIT     | F        |
| COMBINEAGEGROUPS    | F        |
| INTERNALEVENT       | F        |
| ISDIRTY             | F        |
| SWIMEVENTID         | 90589    |
| SWIMSESSIONID       | 90587    |
| SWIMSTYLEID         | 1003     |
| GENDER              | 2        |
| EVENTNUMBER         | 1        |
| SORTCODE            | 1        |
| LANEMAX             | 6        |


**AGEGROUP**

| Поле | Значение |
| --- | --- |
| AGEBYTOTAL | F |
| FORCEPRELIM | T |
| SCORETYPE | 1 |
| USEFORMEDALS | T |
| ALLOFFICIAL | F |
| RESULTCOUNT | 0 |
| USEFORSCORING | T |
| SEEDWITHTSONLY | F |
| FINALSEEDTYPE | 1 |
| AFINAL8LANES | F |
| ISDIRTY | F |
| AGEGROUPID | 90590 |
| SWIMEVENTID | 90589 |
| AGEMIN | 10 |
| AGEMAX | 11 |
| GENDER | 2 |
| SORTCODE | 1 |


**EVENTRECORD**

| Поле | Значение |
| --- | --- |
| ONRESULTLIST | T |
| ONSTARTLIST | T |
| EVENTRECORDID | 90593 |
| SWIMEVENTID | 90589 |
| LISTID | 80286 |
| MARKER | МСМК |
| SORTCODE | 1 |


**CLUB**

| Поле | Значение |
| --- | --- |
| CLUBID | 90619 |
| NAME | Клуб тест |
| NATION | RUS |
| CLUBTYPE | 1 |
| ISDIRTY | F |


**ATHLETE**

| Поле | Значение |
| --- | --- |
| ATHLETEID | 90620 |
| CLUBID | 90619 |
| FIRSTNAME | Анна |
| LASTNAME | Тест1 |
| FIRSTNAME_UPPER | АННА |
| LASTNAME_UPPER | ТЕСТ1 |
| GENDER | 2 |
| BIRTHDATE | 2015-03-01T00:00 |
| NATION | RUS |
| ISDIRTY | F |
| HANDICAPS | 0 |
| HANDICAPSB | 0 |
| HANDICAPSM | 0 |
| SWRID | 0 |
| SDMSID | 0 |


**SWIMRESULT**

| Поле         | Значение   |
| ------------ | ---------- |
| FINALFIX     | F          |
| REACTIONTIME | -32768     |
| RESULTSTATUS | 0          |
| SWIMTIME     | 71000      |
| LATEENTRY    | F          |
| BONUSENTRY   | F          |
| QTTIME       | 2147483647 |
| DSQNOTIFIED  | F          |
| PADTIME      | 71000      |
| USETIMETYPE  | 1          |
| NOADVANCE    | F          |
| QTTIMING     | 0          |
| SWIMRESULTID | 90621      |
| ATHLETEID    | 90620      |
| SWIMEVENTID  | 90589      |
| AGEGROUPID   | 90590      |
| ENTRYTIME    | 73000      |
| ENTRYCOURSE  | 2          |
| HEATID       | 90641      |
| LANE         | 3          |


**HEAT**

| Поле | Значение |
| --- | --- |
| AGEGROUPORDER | 0 |
| RACESTATUS | 5 |
| HEATID | 90641 |
| AGEGROUPID | 0 |
| SWIMEVENTID | 90589 |
| HEATNUMBER | 2 |
| SORTCODE | 2 |


**SPLIT**

| Поле | Значение |
| --- | --- |
| SWIMRESULTID | 90621 |
| DISTANCE | 50 |
| SWIMTIME | 34000 |


**RESULTPLACE**

| Поле | Значение |
| --- | --- |
| AGEGROUPID | 90590 |
| SORTCODE | 0 |
| RESULTID | 90621 |
| PLACE | 1 |
| FJEFFECTIVE | 0 |

### Все ключи BSGLOBAL исследованной базы

Полный перечень для профиля с 40 таблицами. В графе «В примере» отмечено, что сохраняется в контрольной базе. Названия параметров диалогов приведены без персональных значений.

| Ключ | В примере | Формат | Вложенные параметры |
| --- | --- | --- | --- |
| AgegroupHeatCountSet | да | scalar | — |
| AgegroupNames | да | XML | — |
| BSAPPLICATION | да | scalar | — |
| BSDB_DDL_VERSION_APPLICATION | да | scalar | — |
| BSDB_DDL_VERSION_PICTURE | да | scalar | — |
| BSDB_DDL_VERSION_SW_KATALOG | да | scalar | — |
| BSSwLifeSavingStylesVersion | да | scalar | — |
| CERTIFICATES | да | XML | — |
| COMBINEDEVENTS | да | XML | — |
| DB_DDL_VERSION_BASE | да | scalar | — |
| DocumentSettings | да | XML | — |
| GeneralSettings | да | key=value | RESULTPOINTMAX, RESULTPOINTMIN |
| GUISettings | нет | key=value | TFLayoutEditorDlgFile, TFLayoutEditorDlgLayoutType, TFLayoutEditorDlgLayout, TimeStandardImportFile, FileExportLenexInvitation, LiveResultsUsed, ModulResultLastEvent, ModulResultLastHeat, TimingMasterIndex, TimingDlgCount, ActiveModul, BaseFile, TFAgegroupNameDlg, ModulResultLastSession, SplashMeMessageIdNext, ME.TrvAthlete.IsCustom, MR.TrvResult.IsCustom |
| MEETVALUES | да | key=value | HOSTCLUBURL, ORGANIZERURL, RESULTURL, CONTACTINTERNET, AGEDISPLAY, LANEMAX, LANEMIN, NAMEOPTIONS, POINTS, POINTSHANDICAP, POINTSMASTER, RESERVECOUNT, STARTMETHOD, TIMING, TOUCHPADMODE, NAME, NAMEEN, MEETNUMBER, CITY, CITYEN, STATE, NATION, AGEDATE, QUALIFYFROM, QUALIFYUNTIL, DEADLINE, COURSE, ATHLETENAMESHORTEN, ATHLETELASTNAMEUPPER, EVENTAGEDISPLAY, FEECLUB, FEEATHLETE, ENTRYTIMECONVERSION, ENTRYTIMEPERCENT, POOLNAME, ORGANIZER, HOSTCLUB, CONTACTNAME, CONTACTSTREET, CONTACTSTREET2, CONTACTCITY, CONTACTZIP, CONTACTPHONE, CONTACTFAX, CONTACTEMAIL, SEEDEXHLAST, SEEDBONUSLAST, ATHLETENAMEORDER, FEELATERELAY, RELAYTOYOUNGALLOWED, MAXENTRIESATHLETE, AGECACLTYPE, MAXENTRIESRELAY, SPECIALFEATURENATION, FEERELAY, ENTRYTYPE, FACILITYNAME, WITHDRAWUNTIL, EXHWHENTSMISSED, CURRENCY, SPLITSFORRECORDS, BACKUPMAXDELTA, LANESBYPLACE, MEETTYPE, MASTERS, SHOWEVENTDAYTIME, SHOWHEATDAYTIME, STREAMURL, SHOWPERSONALBESTS, RELAYFIRSTLEGFORRECORDS, ISDIRTY |
| POINTSCORE | да | XML | — |
| REPORTDEFINITION | да | XML | — |
| REPORTSETTINGS | да | key=value | EVENTEXTRAINFO, EVENTDAYTIME, HTMLTOPLINKS, AGEGROUPFROM, AGEGROUPTO, RESPLACECOUNT, RESSHOWDSQTIME, RESSHOWTIMENOTS, RESSHOWRELAYRT, RECORDWIDTHNAME, RECORDWIDTHCODE, RECORDWIDTHCITY, RECORDWIDTHDATE, RESSPLITINDIVIDUAL, RESSPLIT100ONLY, RESSPLITRELAY, LYTFSTARTLIST, LYTSTARTLIST, STLNULLHEAT, STLHEATSLEFTRIGHT, STLHEATSSINGLEMIN, STLRELAYSWIMMERS, STLHEATDAYTIME, STLHEATWITHFASTEST, STLBREAKCEREMONY, STLHEATAGEGROUP, STLFORCEEMPTYLANES, RES2COLUMN, RESSPLITTYPE, RESSHOWDNS, RESSHOWWDR, AGEGROUPTITLEEXTENDED, SESSIONTITLE, EVENTNEWPAGE, AGEGROUPNEWPAGE, HTMLFILEPEREVENT, REPORTHEADER, SESSIONNEWPAGE, RECORDMEETYEARONLY, LYTRESULTHTML, LYTRESULTNOSPLIT, LYTRESULT2SPLIT, LYTRESULT4SPLIT, LYTRESULT2COLUMN, LYTENTRYLIST, STLRELAYSWIMMERAGE, STLSHOWWDR, LYTENTRYBYATHLETE, LYTENTRYCONFIRMATION, RELAYSWIMMERHANDICAP, AGEGROUPS, ATHLETESTATUSFLAGS, RESSHOWDSQREASON, RECORDWITHENTRYONLY |
| REPORTSETTINGS_LIVE | да | key=value | EVENTEXTRAINFO, EVENTDAYTIME, HTMLTOPLINKS, AGEGROUPFROM, AGEGROUPTO, RESPLACECOUNT, RESSHOWDSQTIME, RESSHOWTIMENOTS, RESSHOWRELAYRT, RECORDWIDTHNAME, RECORDWIDTHCODE, RECORDWIDTHCITY, RECORDWIDTHDATE, RESSPLITINDIVIDUAL, RESSPLIT100ONLY, RESSPLITRELAY, STLSHOWWDR, LYTFSTARTLIST, EVENTNEWPAGE, SESSIONNEWPAGE, SESSIONTITLE, STLBREAKCEREMONY, STLHEATSLEFTRIGHT, STLHEATWITHFASTEST, STLNULLHEAT, STLHEATSSINGLEMIN, STLRELAYSWIMMERS, STLHEATDAYTIME, STLHEATAGEGROUP, STLFORCEEMPTYLANES, STLRELAYSWIMMERAGE, RES2COLUMN, RESSPLITTYPE, RESSHOWDNS, RESSHOWWDR, LYTRESULTHTML, LYTRESULTNOSPLIT, LYTRESULT2SPLIT, LYTRESULT4SPLIT, LYTRESULT2COLUMN, LYTENTRYLIST, LYTSTARTLIST, RECORDMEETYEARONLY, AGEGROUPTITLEEXTENDED, AGEGROUPNEWPAGE, HTMLFILEPEREVENT, REPORTHEADER, RESSHOWDSQREASON, AGEGROUPS, ATHLETESTATUSFLAGS, RECORDWITHENTRYONLY, RELAYSWIMMERHANDICAP, LYTENTRYBYATHLETE, LYTENTRYCONFIRMATION |
| SETTINGS_LiveResults | да | key=value | ChkSwrAppActive, ChkSwrAppHasMessages, ELiveInfoServerPortNr, ELiveInfoUdpNotificationPortNr, ChkSchedulCeremonies, ChkScheduleBreak, CBLanguagePrimary, CBLanguageSecondary, EFreeTextIndex, EPassword, EHostName, ERemoteDirectory, EPortNumber, EUsername, ChkPassiveMode, CBConnectType, CBUploadType, ChkPdfCreate, CBLastHeatEventColumn1, CBLastHeatEventColumn2, ChkLastHeatEvent, ELastHeatEventRefreshTime, ELastHeatEventHeight, ELastHeatEventWidth, CBLastHeatEventEntrySort, ChkResultFileLenex, ChkResultFileSDIF, ChkResultFileDSV, ChkProgressionSummary, ChkProgressionDetails, ChkProgDetNewPagePerClub, ChkEListGroupByAgegroup, CBEListRejectSelect, CBEListSorting, CBEStatColumnType1, CBEStatColumnType2, ChkEStatRejectedSeparated, ChkEStatWithdrawn, ChkEntryStatistics, CBEStatSortGroup, ChkEStatPrintEmptyClubs, CBEntryStartListMode, ChkMedals, ChkMedalGroupByAgegroups, ChkOnlyTeamsWithMedals, ChkColumnsFinalists, ChkMultiMedalist, CBMultiMedalistGrouping, ChkMultiMedalistWithRelays, CBMedalGrouping, ChkMedalSplitGender, ChkMedalistByEvent, ChkMedalistByClub, CBMedalColumnMode, EAgegroupEventMen, EResultCount, ChkBPerfSplitGender, ChkBPerfUseAllResults, ChkBPerfUseExhResults, ChkBestPerformance, EAgegroupEventWomen, ChkBPerfUseRelayResults, ECEvNumberOfPlaces, ChkCEvListAllSwimmers, CBCEvReportType, ChkTrvCombinedEvents, IsActive, DataDirectory, DocumentSettings |
| SETTINGS_ReportClubsPersonsXls | нет | scalar | — |
| SETTINGS_TdlgTnConfirmList | нет | key=value | EFirstPage, CBSex, CBSwNumberType, CBEntryPrintType, CBSortType, ChkDoRelayNames, CBRejectSelect, edtAdrPosTop, edtAdrPosLeft, memAfter.Count, memBefore.Count, ChkDoEntryFees, LkpClubSelect, DocumentSettings |
| SETTINGS_TFAccreditationCard | нет | key=value | ChkDoHeatLane, LkpClubSelect, LkpAthleteSelect, DocumentSettings |
| SETTINGS_TFBackupRestoreDlg | нет | key=value | ChkConcurrentBackup |
| SETTINGS_TFCalculateScheduleDlg | нет | key=value | ESessions, EBreakHeat, EBreakEvent, EBreakCeremony, ERoundTimeTo, EBreakHeatBackstroke, EBreakSessions |
| SETTINGS_TFExportEntryDlg | нет | key=value | CBEntryFormat, ChkLenexWithHeatLane, ChkLenexWithContacts, ChkSDifCompressFile, ChkCsvCompressFile |
| SETTINGS_TFExportInvitationDlg | нет | key=value | CBInvitationFormat, ELenexFile |
| SETTINGS_TFExportResultDlg | нет | key=value | CBResultFormat, ChkLenexWithHeatLane, ChkLenexWithEntries, ChkSDifCompressFile, ChkSemifinalSeparate, CBPointScore, ChkCsvCompressFile, ChkDsvCompressFile, ChkTopSwimCompressFile |
| SETTINGS_TFImportEntriesDlg | нет | key=value | ChkAthleteDelete, CBEntryDeleteMode, EPointsMin, EPointsMax, CBJudgeImportMode, ChkCoachDelete, ChkOfficialDelete, ChkImportHeatLane, ImportFile1 |
| SETTINGS_TFImportSettingsDlg | нет | key=value | ChkAgeGroupNames, ChkDsqItems, ChkCatalogs, ChkReportSettings, ChkReportLayouts, ChkPointScores, ChkCertificates, ChkSwimStyles, ChkClubs, ChkEventStructure, ChkEventRecords, ChkRecordLists, ChkRecords, ChkTimeStandardLists, ChkAthletes, ChkOfficials, ChkJury |
| SETTINGS_TFReportAthletesListDlg | нет | key=value | DocumentSettings, CBDetails, CBSortBy, ESessions |
| SETTINGS_TFReportBaseDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportBestPerformanceDlg | да | key=value | ChkPublishOrder, EPageNumber, ChkSplitGender, ChkUseAllResults, ChkUseExhResults, EAgeGroupEvent, EResultCount, ChkUseRelayResults, DocumentSettings, EAgegroupEventMen, EAgegroupEventWomen |
| SETTINGS_TFReportCertificateAthleteDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportCertificatesEventDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportClubsListDlg | нет | key=value | DocumentSettings, CBDetails, CBSortBy |
| SETTINGS_TFReportCombinedEventsDlg | нет | key=value | EPageNumber, ChkPublishOrder, CBReportType, ENumberOfPlaces, ChkListAllSwimmers, DocumentSettings, ChkTrvCombinedEvents |
| SETTINGS_TFReportDSQReasonsDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportEntryByAthleteDlg | нет | key=value | DocumentSettings, ChkPublishOrder, EPageNumber, CBLayout, CBRejectSelect, ChkDoRelayNames, CBAthleteSort, ChkNewPagePerClub |
| SETTINGS_TFReportEntryConfirmationDlg | нет | key=value | ChkPublishOrder, EPageNumber, CBLayout, CBRejectSelect, ChkDoRelayNames, CBAthleteSort, ChkNewPagePerClub, EAddrPosX, EAddrPosY, ChkDoEntryStatistic, MTextAfter.Count, MTextBefore.Count, ChkDoOfficials, ChkDoCoaches |
| SETTINGS_TFReportEntryExceptionsDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportEntryFeesDlg | нет | key=value | DocumentSettings, ChkPublishOrder, EPageNumber, ChkDetails, ChkCountWithdrawls, ChkSeparateRejected |
| SETTINGS_TFReportEntryListDlg | нет | key=value | DocumentSettings, ChkPublishOrder, EPageNumber, CBLayout, CBRejectSelect, ChkGroupByAgegroup, CBEntrySort, CurrentPrinter, PdfFile |
| SETTINGS_TFReportEntryStatisticsDlg | нет | key=value | ChkPublishOrder, EPageNumber, ChkNations, CBColumnType1, CBColumnType2, ChkWithdrawn, ChkRejectedSeparated, CBSortGroup, DocumentSettings, ChkPrintEmptyClubs |
| SETTINGS_TFReportEventStructureDlg | нет | key=value | ChkPublishOrder, EPageNumber, ChkAgegroupDeatils, ChkPrintRecords, ChkPrintTimeStandards, DocumentSettings |
| SETTINGS_TFReportFinesDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportJuryDlg | нет | key=value | EPageNumber, ChkPublishOrder, ChkWithTitle, DocumentSettings |
| SETTINGS_TFReportLuxEuroMeetScoreDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportLuxSmallStatesDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportMedalistByEventDlg | нет | key=value | DocumentSettings, ChkPublishOrder, EPageNumber, RBColumnsOne, RBColumnsTwo, CBLayout, ChkGenderSeparated, CBColumnMode |
| SETTINGS_TFReportMedalistsByClubDlg | нет | key=value | ChkPublishOrder, EPageNumber, CBGrouping, ChkGenderSeparated, DocumentSettings |
| SETTINGS_TFReportMedalsDlg | нет | key=value | ChkPublishOrder, EPageNumber, ChkGroupByAgegroups, ChkOnlyTeamsWithMedals, CBGrouping, DocumentSettings |
| SETTINGS_TFReportMeetDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportMultiMedalistsDlg | нет | key=value | ChkPublishOrder, EPageNumber, CBGroupBy, ChkWithRelays, DocumentSettings, ChkOneMedalAthletes |
| SETTINGS_TFReportOfficialsListDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportPointScoreDlg | нет | key=value | DocumentSettings, ChkPublishOrder, EPageNumber, ChkOnlyTeamsWithScore, ChkDetails, CBPointScore |
| SETTINGS_TFReportProgressionCertificateDlg | нет | key=value | ChkPublishOrder, EPageNumber, DocumentSettings |
| SETTINGS_TFReportProgressionDetailsDlg | нет | key=value | ChkPublishOrder, EPageNumber, DocumentSettings, LkpClubSelect |
| SETTINGS_TFReportProgressionDlg | нет | key=value | EPageNumber, ChkPublishOrder, DocumentSettings |
| SETTINGS_TFReportRecordlistDlg | нет | key=value | ChkPublishOrder, EPageNumber, LBRecordLists, LBFilterGender, LBFilterCourse, ChkIndividual, ChkRelay, ChkHistory, DocumentSettings, ChkTrvRecordLists, ChkTrvFilterGender, ChkTrvFilterCourse, ChkRelayNames |
| SETTINGS_TFReportRecordsByEventDlg | нет | key=value | ChkPublishOrder, EPageNumber, LBRecordLists, DocumentSettings, ChkTrvRecordLists |
| SETTINGS_TFReportRelaysByClub | нет | key=value | DocumentSettings |
| SETTINGS_TFReportResultListDlg | нет | key=value | ChkPublishOrder, EPageNumber, DocumentSettings, HtmlFile, CurrentPrinter, EEvents |
| SETTINGS_TFReportScheduleDlg | нет | key=value | EPageNumber, ChkPublishOrder, DocumentSettings, CurrentPrinter, PdfFile, EEvents |
| SETTINGS_TFReportStartListDlg | нет | key=value | ChkPublishOrder, EPageNumber, CBLayout, CBLayoutFinal, DocumentSettings, CurrentPrinter, EEvents, PdfFile |
| SETTINGS_TFReportStartListExtDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportSuiRefereeDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportTeamSuiDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFSeedPrelimDlg | да | key=value | EEvents, CBEntryTimeConversion, EConversionPercent, ChkSeedBonusLast, ChkSeedEXHLast, ChkSeedLateEntryLast, CBSeedingType, CBHeatOrderTime, CBHeatOrderAge, CBAgegroupHeatPosition, ChkNoNewHeatsIfNoTimeStandard, ChkFillAgegroupMainHeats, ChkCombineAgegroupHeats, ChkNoNTInMainHeats, ChkNoResortForFinal, ChkOnlyMainHeatWhenMedals |
| SETTINGS_TimingSystemDlg0 | нет | key=value | EAresDirectory, CBAresRecordType0, CBAresRecordType1, CBAresRecordType2, CBAresCodeType, ChkAresAllUpperCase, ChkAresAllNormalize, CBOs2000RecordType, CBOs2000CodeType, CBOsMeetFilenames, ChkOs2000AllUpperCase, CBOsConnectionType, EDolphinDataDirectory, CBTsLenexRecordType2, CBTsLenexRecordType0, CBTsLenexRecordType1, CBTsLenexCodeType, EWylasPortNr, EWylasUsername, EWylasPassword, ChkWylasAutoOfficial, CBQuantum2CodeType, CBQuantum2RecordType2, CBQuantum2RecordType0, CBQuantum2RecordType1, ETimeDropsDirectory, ETimeDropsPortNr, CBTimeDropsRecordType1, CBTimeDropsRecordType2, CBTimeDropsRecordType3, EJsonPortNr, EJsonApiKey, CBTimingSystem, EComSettings, EIdentification, CBSession, IsActive, AresExportDirectory |
| SETTINGS_TimingSystemDlg1 | нет | key=value | CBAresRecordType0, CBAresRecordType1, CBAresRecordType2, CBAresCodeType, ChkAresAllUpperCase, ChkAresAllNormalize, CBOs2000RecordType, CBOs2000CodeType, CBOsMeetFilenames, ChkOs2000AllUpperCase, CBOsConnectionType, CBTsLenexRecordType2, CBTsLenexRecordType0, CBTsLenexRecordType1, EWylasPortNr, EWylasUsername, EWylasPassword, CBTimingSystem, EComSettings, EIdentification, CBSession, IsActive |
| SETTINGS_TSeedFinals | нет | key=value | ChkShowEditDlg |
| SETTINGS_TSeedSwimOffs | нет | key=value | ChkShowEditDlg |
| SETTINGS_TFReportEntryIntervalByAthleteDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportEntryWithdrawlsDlg | нет | key=value | DocumentSettings |
| SETTINGS_TFReportHeatResultsDlg | нет | key=value | DocumentSettings |
| BsSwHandicapMedleyStylesOk | да | scalar | — |
| SETTINGS_TdlgLaneStartlist | нет | key=value | edtExemplare, edtRnNumbs, edtFirstPage, DocumentSettings |

### Данные настроек контрольного старта

Ниже приведено содержимое полей, которое хранит сама MDB. Обозначение ⟨81⟩ в многострочных строках заменяется одним символом U+0081. Между параметрами использовать CRLF, включая последний перенос у списков параметров. Вложенные XML-документы сохранять как текст поля. При замене реквизитов обновлять заголовки печати и онлайна одновременно.

#### AgegroupHeatCountSet

`F`

#### AgegroupNames

NULL

#### BSAPPLICATION

`Meet Manager - MEET`

#### BSDB_DDL_VERSION_APPLICATION

`20260901`

#### BSDB_DDL_VERSION_PICTURE

`01.01`

#### BSDB_DDL_VERSION_SW_KATALOG

`01.00`

#### BSSwLifeSavingStylesVersion

`2`

#### CERTIFICATES

    <?xml version="1.0" encoding="UTF-16"?>
    <CERTIFICATESDEFINITON />

#### COMBINEDEVENTS

    <?xml version="1.0" encoding="UTF-16"?>
    <COMBINEDEVENTDEFINITION>
      <COMBINEDEVENTS>
        </COMBINEDEVENTS>
    </COMBINEDEVENTDEFINITION>

#### DB_DDL_VERSION_BASE

`20261101`

#### DocumentSettings

    <?xml version="1.0" encoding="UTF-16"?>
    <DOCUMENTSETTING margintop="0.5" marginbottom="0.5" marginleft="1" marginright="1" columncount="1" varfontname="Arial" fixfontname="Courier New" headerpercolumn="F" orientation="PORTRAIT" addressleft="12" addresstop="5" footerfontsize="8" htmlindexfile="index.html" htmltablewidth="-1">
      </DOCUMENTSETTING>

#### GeneralSettings

    RESULTPOINTMAX=I;1200
    RESULTPOINTMIN=I;1

#### MEETVALUES

    HOSTCLUBURL=S;
    ORGANIZERURL=S;
    RESULTURL=S;
    CONTACTINTERNET=S;
    AGEDISPLAY=I;1
    LANEMAX=I;6
    LANEMIN=I;1
    NAMEOPTIONS=S;2,4,5
    POINTS=I;3019
    POINTSHANDICAP=I;1035
    POINTSMASTER=I;111
    RESERVECOUNT=I;
    STARTMETHOD=I;1
    TIMING=I;1
    TOUCHPADMODE=I;1
    NAME=S;Тестовый старт
    NAMEEN=S;
    MEETNUMBER=S;
    CITY=S;Москва
    CITYEN=S;
    STATE=S;
    NATION=S;RUS
    AGEDATE=D;20261231000000000
    QUALIFYFROM=D;
    QUALIFYUNTIL=D;
    DEADLINE=D;
    COURSE=I;2
    ATHLETENAMESHORTEN=I;2
    ATHLETELASTNAMEUPPER=B;T
    EVENTAGEDISPLAY=I;2
    FEECLUB=F;0
    FEEATHLETE=F;0
    ENTRYTIMECONVERSION=I;0
    ENTRYTIMEPERCENT=I;0
    POOLNAME=S;Учебный бассейн
    ORGANIZER=S;
    HOSTCLUB=S;
    CONTACTNAME=S;
    CONTACTSTREET=S;
    CONTACTSTREET2=S;
    CONTACTCITY=S;
    CONTACTZIP=S;
    CONTACTPHONE=S;
    CONTACTFAX=S;
    CONTACTEMAIL=S;
    SEEDEXHLAST=B;F
    SEEDBONUSLAST=B;F
    ATHLETENAMEORDER=I;1
    FEELATERELAY=F;
    RELAYTOYOUNGALLOWED=I;
    MAXENTRIESATHLETE=I;
    AGECACLTYPE=I;0
    MAXENTRIESRELAY=I;
    SPECIALFEATURENATION=I;0
    FEERELAY=F;0
    ENTRYTYPE=I;0
    FACILITYNAME=S;Учебный бассейн
    WITHDRAWUNTIL=D;
    EXHWHENTSMISSED=B;F
    CURRENCY=S;
    SPLITSFORRECORDS=B;F
    BACKUPMAXDELTA=I;300
    LANESBYPLACE=S;
    MEETTYPE=S;
    MASTERS=B;F
    SHOWEVENTDAYTIME=B;F
    SHOWHEATDAYTIME=B;F
    STREAMURL=S;
    SHOWPERSONALBESTS=B;T
    RELAYFIRSTLEGFORRECORDS=B;T
    ISDIRTY=B;F

#### POINTSCORE

    <?xml version="1.0" encoding="UTF-16"?>
    <POINTSCOREDEFINITION><POINTSCORES /></POINTSCOREDEFINITION>

#### REPORTDEFINITION

    <REPORTDEFINITION>
      <LAYOUTS>
        <LAYOUT layoutid="5" type="RESULTHTML" name="Размещение по умолчанию" fontsize="40" legendsize="30" splitofs="8">
          <COLUMNS>
            <COLUMN type="PLACE" width="6" />
            <COLUMN type="EMPTY" width="2" />
            <COLUMN type="FULLNAME" width="30" legende="ФИО" />
            <COLUMN type="BIRTHDATE" width="12" legende="Дата рождения" />
            <COLUMN type="CLUBSHORTNAME" width="20" />
            <COLUMN type="SWIMTIME" width="10" />
            <COLUMN type="POINTS" width="6" />
            <COLUMN type="EMPTY" width="2" />
            <COLUMN type="MIXEDCODES" width="10" legende="Выполнен" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="7" type="STARTLIST" name="Start list (2 columns)" fontsize="80" legendsize="80" splitofs="60" listcols="2" lineheight="1">
          <COLUMNS>
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="LANE" width="20" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="FULLNAME" width="320" />
            <COLUMN type="AGEINFO" width="40" />
            <COLUMN type="CLUBCODE" width="70" />
            <COLUMN type="EMPTY" width="10" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="16" type="ENTRYBYATHLETE" name="With proof of entry time (1 column)" fontsize="90" legendsize="70" listcols="1" lineheight="1">
          <COLUMNS>
            <COLUMN type="FULLNAME" width="300" legende="ФИО" />
            <COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" />
            <COLUMN type="LICENSE" width="65" legende="Разряд" />
            <COLUMN type="SWIMSTYLEEVENT" width="300" legende="Дистанция" />
            <COLUMN type="ENTRYTIME" width="120" legende="Заявочное" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="3" type="RESULT4SPLIT" name="Размещение по умолчанию" fontsize="90" legendsize="80" splitwidth="80" splitofs="50" listcols="1" lineheight="1">
          <COLUMNS><COLUMN type="PLACE" width="35" legende="Место" /><COLUMN type="EMPTY" width="25" /><COLUMN type="FULLNAME" width="320" legende="ФИО" /><COLUMN type="EMPTY" width="10" /><COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" /><COLUMN type="EMPTY" width="10" /><COLUMN type="LICENSE" width="50" legende="Разряд" /><COLUMN type="EMPTY" width="10" /><COLUMN type="CLUBSHORTNAME" width="150" legende="Команда" /><COLUMN type="EMPTY" width="10" /><COLUMN type="SWIMTIME" width="105" legende="Результат" /><COLUMN type="EMPTY" width="15" /><COLUMN type="POINTS" width="40" legende="Очки" /><COLUMN type="EMPTY" width="15" /><COLUMN type="MIXEDCODES" width="95" legende="Выполнен" /></COLUMNS></LAYOUT>
        <LAYOUT layoutid="15" type="ENTRYBYATHLETE" name="Swim style (2 columns)" fontsize="90" legendsize="70" listcols="2" lineheight="1">
          <COLUMNS>
            <COLUMN type="FULLNAME" width="200" />
            <COLUMN type="AGEINFO" width="40" />
            <COLUMN type="CLUBCODE" width="90" />
            <COLUMN type="LICENSE" width="70" />
            <COLUMN type="SWIMSTYLEEVENT" width="200" />
            <COLUMN type="ENTRYTIMESTATUS" width="80" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="24" type="ENTRYLIST" name="Заявочный протокол ВД" fontsize="90" legendsize="70" splitofs="70" listcols="1" lineheight="1">
          <COLUMNS>
            <COLUMN type="PLACE" width="30" legende="." />
            <COLUMN type="EMPTY" width="15" />
            <COLUMN type="FULLNAME" width="300" legende="Фамилия, Имя" />
            <COLUMN type="YOB_YYYY" width="50" legende="г/р" />
            <COLUMN type="EMPTY" width="20" />
            <COLUMN type="CLUBSHORTNAME" width="260" legende="Команда" />
            <COLUMN type="EMPTY" width="20" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="ENTRYTIME" width="120" legende="Заявочное время" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="ENTRYCOURSECHAR" width="10" />
            <COLUMN type="EMPTY" width="60" />
            <COLUMN type="ENTRYTIMECONVERTED" width="100" legende="Конвертированное" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="26" type="RESULTNOSPLIT" name="Итоговый протокол" fontsize="90" legendsize="70" splitofs="50" listcols="1" lineheight="1">
          <COLUMNS><COLUMN type="PLACE" width="35" legende="Место" /><COLUMN type="EMPTY" width="25" /><COLUMN type="FULLNAME" width="320" legende="ФИО" /><COLUMN type="EMPTY" width="10" /><COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" /><COLUMN type="EMPTY" width="10" /><COLUMN type="LICENSE" width="50" legende="Разряд" /><COLUMN type="EMPTY" width="10" /><COLUMN type="CLUBSHORTNAME" width="150" legende="Команда" /><COLUMN type="EMPTY" width="10" /><COLUMN type="SWIMTIME" width="105" legende="Результат" /><COLUMN type="EMPTY" width="15" /><COLUMN type="POINTS" width="40" legende="Очки" /><COLUMN type="EMPTY" width="15" /><COLUMN type="MIXEDCODES" width="95" legende="Выполнен" /></COLUMNS></LAYOUT>
        <LAYOUT layoutid="21" type="ENTRYBYATHLETE" name="Swim style, heat/lane (2 columns)" fontsize="90" legendsize="70" listcols="2">
          <COLUMNS>
            <COLUMN type="FULLNAME" width="160" />
            <COLUMN type="AGEINFO" width="30" />
            <COLUMN type="CLUBCODE" width="70" />
            <COLUMN type="LICENSE" width="60" />
            <COLUMN type="EVENTNUMBER" width="60" />
            <COLUMN type="SWIMSTYLECODE" width="90" />
            <COLUMN type="ENTRYTIMESTATUS" width="90" />
            <COLUMN type="EMPTY" width="20" />
            <COLUMN type="HEATLANE" width="60" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="4" type="RESULT2COLUMN" name="Размещение по умолчанию" fontsize="90" legendsize="80" listcols="1" lineheight="1">
          <COLUMNS>
            <COLUMN type="PLACE" width="40" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="FULLNAME" width="220" />
            <COLUMN type="AGEINFO" width="40" />
            <COLUMN type="CLUBCODE" width="70" />
            <COLUMN type="SWIMTIME" width="80" />
            <COLUMN type="EMPTY" width="5" />
            <COLUMN type="QUALCODE" width="20" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="23" type="STARTLIST" name="Стартовый протокол ВД" fontsize="90" legendsize="70" splitofs="70" listcols="1" lineheight="1">
          <COLUMNS>
            <COLUMN type="LANE" width="30" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="FULLNAME" width="300" legende="Фамилия, Имя" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="YOB_YYYY" width="50" legende="г/р" />
            <COLUMN type="EMPTY" width="15" />
            <COLUMN type="LICENSE" width="40" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="CLUBSHORTNAME" width="260" legende="Команда" />
            <COLUMN type="EMPTY" width="50" />
            <COLUMN type="ENTRYTIMECONVERTED" width="30" legende="." />
            <COLUMN type="EMPTY" width="15" />
            <COLUMN type="EMPTY" width="150" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="17" type="ENTRYBYATHLETE" name="Swim style (4 columns)" fontsize="80" legendsize="70" listcols="4">
          <COLUMNS>
            <COLUMN type="FULLNAME" width="160" />
            <COLUMN type="AGEINFO" width="30" />
            <COLUMN type="CLUBCODE" width="70" />
            <COLUMN type="LICENSE" width="60" />
            <COLUMN type="SWIMSTYLECODE" width="80" />
            <COLUMN type="ENTRYTIMESTATUS" width="70" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="19" type="ENTRYBYATHLETE" name="Swim style, heat/lane, empty field (1 column)" fontsize="90" legendsize="70" listcols="1">
          <COLUMNS>
            <COLUMN type="FULLNAME" width="240" />
            <COLUMN type="GENDER" width="30" />
            <COLUMN type="LEVEL" width="30" />
            <COLUMN type="LICENSE" width="110" />
            <COLUMN type="SWIMSTYLEEVENT" width="240" />
            <COLUMN type="HEATLANE" width="60" />
            <COLUMN type="ENTRYTIME" width="120" />
            <COLUMN type="EMPTY" width="20" />
            <COLUMN type="EMPTYFIELD" width="130" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="2" type="RESULT2SPLIT" name="Размещение по умолчанию" fontsize="90" legendsize="80" splitwidth="90" splitofs="55">
          <COLUMNS><COLUMN type="PLACE" width="35" legende="Место" /><COLUMN type="EMPTY" width="25" /><COLUMN type="FULLNAME" width="320" legende="ФИО" /><COLUMN type="EMPTY" width="10" /><COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" /><COLUMN type="EMPTY" width="10" /><COLUMN type="LICENSE" width="50" legende="Разряд" /><COLUMN type="EMPTY" width="10" /><COLUMN type="CLUBSHORTNAME" width="150" legende="Команда" /><COLUMN type="EMPTY" width="10" /><COLUMN type="SWIMTIME" width="105" legende="Результат" /><COLUMN type="EMPTY" width="15" /><COLUMN type="POINTS" width="40" legende="Очки" /><COLUMN type="EMPTY" width="15" /><COLUMN type="MIXEDCODES" width="95" legende="Выполнен" /></COLUMNS></LAYOUT>
        <LAYOUT layoutid="25" type="ENTRYLIST" name="Заявочный протокол" fontsize="90" legendsize="70" splitofs="70" listcols="1" lineheight="1">
          <COLUMNS><COLUMN type="PLACE" width="35" legende="№" /><COLUMN type="EMPTY" width="25" /><COLUMN type="FULLNAME" width="340" legende="ФИО" /><COLUMN type="EMPTY" width="10" /><COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" /><COLUMN type="EMPTY" width="10" /><COLUMN type="LICENSE" width="55" legende="Разряд" /><COLUMN type="EMPTY" width="10" /><COLUMN type="CLUBSHORTNAME" width="230" legende="Команда" /><COLUMN type="EMPTY" width="15" /><COLUMN type="ENTRYTIME" width="120" legende="Заявочное" /><COLUMN type="EMPTY" width="10" /><COLUMN type="ENTRYCOURSECHAR" width="30" legende="Басс." /></COLUMNS></LAYOUT>
        <LAYOUT layoutid="8" type="STARTLIST" name="Start list (2 columns, empty time field)" fontsize="80" legendsize="80" splitofs="60" listcols="2">
          <COLUMNS>
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="LANE" width="20" />
            <COLUMN type="EMPTY" width="10" />
            <COLUMN type="FULLNAME" width="230" />
            <COLUMN type="AGEINFO" width="40" />
            <COLUMN type="CLUBCODE" width="70" />
            <COLUMN type="EMPTYTIMEFIELD" width="100" />
            <COLUMN type="EMPTY" width="10" />
          </COLUMNS>
        </LAYOUT>
        <LAYOUT layoutid="27" type="STARTLIST" name="Стартовый протокол" fontsize="90" legendsize="70" splitofs="70" listcols="1" lineheight="1">
          <COLUMNS><COLUMN type="LANE" width="35" legende="Дор." /><COLUMN type="EMPTY" width="25" /><COLUMN type="FULLNAME" width="340" legende="ФИО" /><COLUMN type="EMPTY" width="10" /><COLUMN type="BIRTHDATE" width="110" legende="Дата рождения" /><COLUMN type="EMPTY" width="10" /><COLUMN type="LICENSE" width="55" legende="Разряд" /><COLUMN type="EMPTY" width="10" /><COLUMN type="CLUBSHORTNAME" width="230" legende="Команда" /><COLUMN type="EMPTY" width="15" /><COLUMN type="ENTRYTIME" width="120" legende="Заявочное" /><COLUMN type="EMPTY" width="10" /><COLUMN type="ENTRYCOURSECHAR" width="30" legende="Басс." /></COLUMNS></LAYOUT>
      </LAYOUTS>
    </REPORTDEFINITION>

#### REPORTSETTINGS

    EVENTEXTRAINFO=B;F
    EVENTDAYTIME=B;F
    HTMLTOPLINKS=B;F
    AGEGROUPFROM=I;1
    AGEGROUPTO=I;999
    RESPLACECOUNT=I;9999
    RESSHOWDSQTIME=B;F
    RESSHOWTIMENOTS=B;F
    RESSHOWRELAYRT=B;T
    RECORDWIDTHNAME=S;400
    RECORDWIDTHCODE=S;
    RECORDWIDTHCITY=S;150
    RECORDWIDTHDATE=S;100
    RESSPLITINDIVIDUAL=I;2147483647
    RESSPLIT100ONLY=I;2147483647
    RESSPLITRELAY=I;3
    LYTFSTARTLIST=I;27
    LYTSTARTLIST=I;27
    STLNULLHEAT=B;F
    STLHEATSLEFTRIGHT=B;F
    STLHEATSSINGLEMIN=I;0
    STLRELAYSWIMMERS=B;F
    STLHEATDAYTIME=B;F
    STLHEATWITHFASTEST=B;T
    STLBREAKCEREMONY=B;T
    STLHEATAGEGROUP=B;F
    STLFORCEEMPTYLANES=B;T
    RES2COLUMN=B;F
    RESSPLITTYPE=I;0
    RESSHOWDNS=B;F
    RESSHOWWDR=B;F
    AGEGROUPTITLEEXTENDED=B;F
    SESSIONTITLE=B;F
    EVENTNEWPAGE=B;F
    AGEGROUPNEWPAGE=B;F
    HTMLFILEPEREVENT=B;F
    REPORTHEADER=M;Тестовый старт⟨81⟩r⟨81⟩nМосква · 25 м
    SESSIONNEWPAGE=B;T
    RECORDMEETYEARONLY=B;F
    LYTRESULTHTML=I;5
    LYTRESULTNOSPLIT=I;26
    LYTRESULT2SPLIT=I;2
    LYTRESULT4SPLIT=I;3
    LYTRESULT2COLUMN=I;4
    LYTENTRYLIST=I;25
    STLRELAYSWIMMERAGE=B;F
    STLSHOWWDR=B;F
    LYTENTRYBYATHLETE=I;16
    LYTENTRYCONFIRMATION=I;16
    RELAYSWIMMERHANDICAP=B;F
    AGEGROUPS=S;
    ATHLETESTATUSFLAGS=M;
    RESSHOWDSQREASON=B;F
    RECORDWITHENTRYONLY=B;F

#### REPORTSETTINGS_LIVE

    EVENTEXTRAINFO=B;F
    EVENTDAYTIME=B;T
    HTMLTOPLINKS=B;T
    AGEGROUPFROM=I;1
    AGEGROUPTO=I;999
    RESPLACECOUNT=I;9999
    RESSHOWDSQTIME=B;F
    RESSHOWTIMENOTS=B;F
    RESSHOWRELAYRT=B;T
    RECORDWIDTHNAME=S;250
    RECORDWIDTHCODE=S;80
    RECORDWIDTHCITY=S;200
    RECORDWIDTHDATE=S;100
    RESSPLITINDIVIDUAL=I;1
    RESSPLIT100ONLY=I;800
    RESSPLITRELAY=I;3
    STLSHOWWDR=B;F
    LYTFSTARTLIST=I;27
    EVENTNEWPAGE=B;T
    SESSIONNEWPAGE=B;T
    SESSIONTITLE=B;F
    STLBREAKCEREMONY=B;F
    STLHEATSLEFTRIGHT=B;F
    STLHEATWITHFASTEST=B;T
    STLNULLHEAT=B;F
    STLHEATSSINGLEMIN=I;
    STLRELAYSWIMMERS=B;T
    STLHEATDAYTIME=B;T
    STLHEATAGEGROUP=B;F
    STLFORCEEMPTYLANES=B;F
    STLRELAYSWIMMERAGE=B;T
    RES2COLUMN=B;F
    RESSPLITTYPE=I;0
    RESSHOWDNS=B;T
    RESSHOWWDR=B;F
    LYTRESULTHTML=I;5
    LYTRESULTNOSPLIT=I;26
    LYTRESULT2SPLIT=I;2
    LYTRESULT4SPLIT=I;3
    LYTRESULT2COLUMN=I;4
    LYTENTRYLIST=I;25
    LYTSTARTLIST=I;27
    RECORDMEETYEARONLY=B;F
    AGEGROUPTITLEEXTENDED=B;F
    AGEGROUPNEWPAGE=B;F
    HTMLFILEPEREVENT=B;F
    REPORTHEADER=M;Тестовый старт⟨81⟩r⟨81⟩nМосква · 25 м
    RESSHOWDSQREASON=B;T
    AGEGROUPS=S;
    ATHLETESTATUSFLAGS=M;
    RECORDWITHENTRYONLY=B;F
    RELAYSWIMMERHANDICAP=B;F
    LYTENTRYBYATHLETE=I;16
    LYTENTRYCONFIRMATION=I;16

#### SETTINGS_LiveResults

    ChkSwrAppActive=F
    ChkSwrAppHasMessages=T
    ELiveInfoServerPortNr=3001
    ELiveInfoUdpNotificationPortNr=0
    ChkSchedulCeremonies=T
    ChkScheduleBreak=T
    CBLanguagePrimary=0
    CBLanguageSecondary=0
    EHostName=origin.swimtab.ru
    EPortNumber=21
    EUsername=swim
    ChkPassiveMode=T
    CBConnectType=0
    CBUploadType=2
    ChkPdfCreate=T
    CBLastHeatEventColumn1=0
    CBLastHeatEventColumn2=3
    ChkLastHeatEvent=T
    ELastHeatEventRefreshTime=10
    ELastHeatEventHeight=600
    ELastHeatEventWidth=600
    CBLastHeatEventEntrySort=3
    ChkResultFileLenex=T
    ChkResultFileSDIF=F
    ChkResultFileDSV=F
    ChkProgressionSummary=F
    ChkProgressionDetails=T
    ChkProgDetNewPagePerClub=T
    ChkEListGroupByAgegroup=F
    CBEListRejectSelect=0
    CBEListSorting=0
    CBEStatColumnType1=0
    CBEStatColumnType2=0
    ChkEStatRejectedSeparated=F
    ChkEStatWithdrawn=T
    ChkEntryStatistics=F
    CBEStatSortGroup=0
    ChkEStatPrintEmptyClubs=T
    CBEntryStartListMode=2
    ChkMedals=T
    ChkMedalGroupByAgegroups=F
    ChkOnlyTeamsWithMedals=F
    ChkColumnsFinalists=F
    ChkMultiMedalist=T
    CBMultiMedalistGrouping=0
    ChkMultiMedalistWithRelays=T
    CBMedalGrouping=1
    ChkMedalSplitGender=F
    ChkMedalistByEvent=T
    ChkMedalistByClub=T
    CBMedalColumnMode=1
    EResultCount=3
    ChkBPerfSplitGender=T
    ChkBPerfUseAllResults=F
    ChkBPerfUseExhResults=F
    ChkBestPerformance=F
    ChkBPerfUseRelayResults=T
    ECEvNumberOfPlaces=999
    ChkCEvListAllSwimmers=F
    CBCEvReportType=0
    IsActive=F

#### SETTINGS_TFReportBestPerformanceDlg

    ChkPublishOrder=F
    EPageNumber=1
    ChkSplitGender=T
    ChkUseAllResults=F
    ChkUseExhResults=F
    EAgeGroupEvent=0
    EResultCount=3
    ChkUseRelayResults=T

#### SETTINGS_TFSeedPrelimDlg

    CBEntryTimeConversion=2
    EConversionPercent=0
    ChkSeedBonusLast=F
    ChkSeedEXHLast=F
    ChkSeedLateEntryLast=F
    CBSeedingType=1
    CBHeatOrderTime=2
    CBHeatOrderAge=1
    CBAgegroupHeatPosition=1
    ChkNoNewHeatsIfNoTimeStandard=F
    ChkFillAgegroupMainHeats=F
    ChkCombineAgegroupHeats=F
    ChkNoNTInMainHeats=F
    ChkNoResortForFinal=F
    ChkOnlyMainHeatWhenMedals=F

#### BsSwHandicapMedleyStylesOk

`True`
