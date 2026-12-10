"use strict";

const SPRITES = {
  pigeon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="20" y="6" width="8" height="1" fill="rgb(43,43,43)"/><rect x="18" y="7" width="12" height="1" fill="rgb(43,43,43)"/><rect x="17" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="8" width="4" height="1" fill="rgb(168,181,201)"/><rect x="23" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="8" width="4" height="1" fill="rgb(168,181,201)"/><rect x="29" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="9" width="12" height="1" fill="rgb(168,181,201)"/><rect x="30" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="10" width="1" height="1" fill="rgb(166,178,197)"/><rect x="18" y="10" width="12" height="1" fill="rgb(168,181,201)"/><rect x="30" y="10" width="1" height="1" fill="rgb(59,61,64)"/><rect x="31" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="11" width="3" height="1" fill="rgb(168,181,201)"/><rect x="20" y="11" width="1" height="1" fill="rgb(17,17,17)"/><rect x="21" y="11" width="1" height="1" fill="rgb(149,160,178)"/><rect x="22" y="11" width="4" height="1" fill="rgb(168,181,201)"/><rect x="26" y="11" width="1" height="1" fill="rgb(69,73,80)"/><rect x="27" y="11" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="11" width="3" height="1" fill="rgb(168,181,201)"/><rect x="31" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="12" width="2" height="1" fill="rgb(168,181,201)"/><rect x="19" y="12" width="2" height="1" fill="rgb(17,17,17)"/><rect x="21" y="12" width="1" height="1" fill="rgb(255,255,255)"/><rect x="22" y="12" width="4" height="1" fill="rgb(168,181,201)"/><rect x="26" y="12" width="1" height="1" fill="rgb(17,17,17)"/><rect x="27" y="12" width="1" height="1" fill="rgb(255,255,255)"/><rect x="28" y="12" width="1" height="1" fill="rgb(17,17,17)"/><rect x="29" y="12" width="2" height="1" fill="rgb(168,181,201)"/><rect x="31" y="12" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="12" width="1" height="1" fill="rgb(41,41,41)"/><rect x="15" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="13" width="3" height="1" fill="rgb(168,181,201)"/><rect x="19" y="13" width="3" height="1" fill="rgb(17,17,17)"/><rect x="22" y="13" width="4" height="1" fill="rgb(168,181,201)"/><rect x="26" y="13" width="3" height="1" fill="rgb(17,17,17)"/><rect x="29" y="13" width="2" height="1" fill="rgb(168,181,201)"/><rect x="31" y="13" width="1" height="1" fill="rgb(55,57,60)"/><rect x="32" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="14" width="4" height="1" fill="rgb(168,181,201)"/><rect x="20" y="14" width="1" height="1" fill="rgb(67,70,76)"/><rect x="21" y="14" width="6" height="1" fill="rgb(168,181,201)"/><rect x="27" y="14" width="1" height="1" fill="rgb(82,88,97)"/><rect x="28" y="14" width="3" height="1" fill="rgb(168,181,201)"/><rect x="31" y="14" width="1" height="1" fill="rgb(98,104,113)"/><rect x="32" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="15" width="1" height="1" fill="rgb(140,150,166)"/><rect x="17" y="15" width="14" height="1" fill="rgb(168,181,201)"/><rect x="31" y="15" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="16" width="1" height="1" fill="rgb(41,41,41)"/><rect x="16" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="16" width="4" height="1" fill="rgb(168,181,201)"/><rect x="21" y="16" width="6" height="1" fill="rgb(43,43,43)"/><rect x="27" y="16" width="4" height="1" fill="rgb(168,181,201)"/><rect x="31" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="17" width="4" height="1" fill="rgb(168,181,201)"/><rect x="21" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="22" y="17" width="1" height="1" fill="rgb(246,126,0)"/><rect x="23" y="17" width="2" height="1" fill="rgb(247,127,0)"/><rect x="25" y="17" width="1" height="1" fill="rgb(99,66,31)"/><rect x="26" y="17" width="1" height="1" fill="rgb(98,104,113)"/><rect x="27" y="17" width="4" height="1" fill="rgb(168,181,201)"/><rect x="31" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="18" width="4" height="1" fill="rgb(168,181,201)"/><rect x="22" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="18" width="2" height="1" fill="rgb(247,127,0)"/><rect x="25" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="26" y="18" width="4" height="1" fill="rgb(168,181,201)"/><rect x="30" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="19" width="1" height="1" fill="rgb(162,174,193)"/><rect x="19" y="19" width="4" height="1" fill="rgb(168,181,201)"/><rect x="23" y="19" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="19" width="4" height="1" fill="rgb(168,181,201)"/><rect x="29" y="19" width="1" height="1" fill="rgb(69,73,77)"/><rect x="30" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="20" width="1" height="1" fill="rgb(145,160,180)"/><rect x="18" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="20" width="1" height="1" fill="rgb(64,67,71)"/><rect x="20" y="20" width="3" height="1" fill="rgb(168,181,201)"/><rect x="23" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="24" y="20" width="1" height="1" fill="rgb(96,102,110)"/><rect x="25" y="20" width="3" height="1" fill="rgb(168,181,201)"/><rect x="28" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="30" y="20" width="1" height="1" fill="rgb(115,125,138)"/><rect x="31" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="21" width="4" height="1" fill="rgb(148,163,184)"/><rect x="19" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="21" y="21" width="1" height="1" fill="rgb(98,104,113)"/><rect x="22" y="21" width="4" height="1" fill="rgb(168,181,201)"/><rect x="26" y="21" width="1" height="1" fill="rgb(55,57,60)"/><rect x="27" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="29" y="21" width="3" height="1" fill="rgb(148,163,184)"/><rect x="32" y="21" width="1" height="1" fill="rgb(137,151,170)"/><rect x="33" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="22" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="22" width="7" height="1" fill="rgb(148,163,184)"/><rect x="21" y="22" width="6" height="1" fill="rgb(43,43,43)"/><rect x="27" y="22" width="7" height="1" fill="rgb(148,163,184)"/><rect x="34" y="22" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="23" width="4" height="1" fill="rgb(43,43,43)"/><rect x="15" y="23" width="18" height="1" fill="rgb(148,163,184)"/><rect x="33" y="23" width="4" height="1" fill="rgb(43,43,43)"/><rect x="9" y="24" width="1" height="1" fill="rgb(41,41,41)"/><rect x="10" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="24" width="1" height="1" fill="rgb(123,137,159)"/><rect x="12" y="24" width="2" height="1" fill="rgb(124,138,160)"/><rect x="14" y="24" width="1" height="1" fill="rgb(67,70,76)"/><rect x="15" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="24" width="15" height="1" fill="rgb(148,163,184)"/><rect x="31" y="24" width="1" height="1" fill="rgb(122,134,150)"/><rect x="32" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="24" width="1" height="1" fill="rgb(109,120,136)"/><rect x="34" y="24" width="2" height="1" fill="rgb(124,138,160)"/><rect x="36" y="24" width="1" height="1" fill="rgb(96,105,120)"/><rect x="37" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="25" width="6" height="1" fill="rgb(124,138,160)"/><rect x="16" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="25" width="14" height="1" fill="rgb(148,163,184)"/><rect x="31" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="25" width="6" height="1" fill="rgb(124,138,160)"/><rect x="38" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="26" width="1" height="1" fill="rgb(101,112,128)"/><rect x="10" y="26" width="6" height="1" fill="rgb(124,138,160)"/><rect x="16" y="26" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="26" width="12" height="1" fill="rgb(148,163,184)"/><rect x="30" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="26" width="1" height="1" fill="rgb(52,53,55)"/><rect x="32" y="26" width="6" height="1" fill="rgb(124,138,160)"/><rect x="38" y="26" width="2" height="1" fill="rgb(43,43,43)"/><rect x="8" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="27" width="8" height="1" fill="rgb(124,138,160)"/><rect x="17" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="27" width="12" height="1" fill="rgb(148,163,184)"/><rect x="30" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="27" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="9" y="28" width="8" height="1" fill="rgb(124,138,160)"/><rect x="17" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="28" width="11" height="1" fill="rgb(148,163,184)"/><rect x="29" y="28" width="1" height="1" fill="rgb(80,85,94)"/><rect x="30" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="28" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="29" width="9" height="1" fill="rgb(124,138,160)"/><rect x="17" y="29" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="29" width="10" height="1" fill="rgb(148,163,184)"/><rect x="29" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="29" width="1" height="1" fill="rgb(90,98,109)"/><rect x="31" y="29" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="29" width="1" height="1" fill="rgb(59,62,66)"/><rect x="40" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="30" width="9" height="1" fill="rgb(124,138,160)"/><rect x="17" y="30" width="1" height="1" fill="rgb(96,105,120)"/><rect x="18" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="30" width="2" height="1" fill="rgb(148,163,184)"/><rect x="21" y="30" width="1" height="1" fill="rgb(155,169,188)"/><rect x="22" y="30" width="4" height="1" fill="rgb(205,213,223)"/><rect x="26" y="30" width="3" height="1" fill="rgb(148,163,184)"/><rect x="29" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="30" width="10" height="1" fill="rgb(124,138,160)"/><rect x="40" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="31" width="10" height="1" fill="rgb(124,138,160)"/><rect x="18" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="31" width="1" height="1" fill="rgb(178,188,204)"/><rect x="20" y="31" width="8" height="1" fill="rgb(205,213,223)"/><rect x="28" y="31" width="1" height="1" fill="rgb(150,165,186)"/><rect x="29" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="31" width="10" height="1" fill="rgb(124,138,160)"/><rect x="40" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="32" width="9" height="1" fill="rgb(124,138,160)"/><rect x="17" y="32" width="1" height="1" fill="rgb(112,123,142)"/><rect x="18" y="32" width="1" height="1" fill="rgb(174,177,181)"/><rect x="19" y="32" width="10" height="1" fill="rgb(205,213,223)"/><rect x="29" y="32" width="1" height="1" fill="rgb(111,113,115)"/><rect x="30" y="32" width="10" height="1" fill="rgb(124,138,160)"/><rect x="40" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="33" width="9" height="1" fill="rgb(124,138,160)"/><rect x="17" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="33" width="1" height="1" fill="rgb(174,177,181)"/><rect x="19" y="33" width="10" height="1" fill="rgb(205,213,223)"/><rect x="29" y="33" width="1" height="1" fill="rgb(174,177,181)"/><rect x="30" y="33" width="1" height="1" fill="rgb(115,128,148)"/><rect x="31" y="33" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="33" width="1" height="1" fill="rgb(85,92,102)"/><rect x="40" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="34" width="2" height="1" fill="rgb(43,43,43)"/><rect x="9" y="34" width="8" height="1" fill="rgb(124,138,160)"/><rect x="17" y="34" width="1" height="1" fill="rgb(174,177,181)"/><rect x="18" y="34" width="1" height="1" fill="rgb(203,209,220)"/><rect x="19" y="34" width="10" height="1" fill="rgb(205,213,223)"/><rect x="29" y="34" width="1" height="1" fill="rgb(174,177,181)"/><rect x="30" y="34" width="1" height="1" fill="rgb(152,155,160)"/><rect x="31" y="34" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="34" width="1" height="1" fill="rgb(43,43,43)"/><rect x="40" y="34" width="1" height="1" fill="rgb(41,41,41)"/><rect x="8" y="35" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="35" width="8" height="1" fill="rgb(124,138,160)"/><rect x="17" y="35" width="1" height="1" fill="rgb(174,177,181)"/><rect x="18" y="35" width="12" height="1" fill="rgb(205,213,223)"/><rect x="30" y="35" width="1" height="1" fill="rgb(174,177,181)"/><rect x="31" y="35" width="8" height="1" fill="rgb(124,138,160)"/><rect x="39" y="35" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="36" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="36" width="7" height="1" fill="rgb(124,138,160)"/><rect x="16" y="36" width="1" height="1" fill="rgb(55,57,60)"/><rect x="17" y="36" width="1" height="1" fill="rgb(174,177,181)"/><rect x="18" y="36" width="12" height="1" fill="rgb(205,213,223)"/><rect x="30" y="36" width="1" height="1" fill="rgb(136,137,140)"/><rect x="31" y="36" width="1" height="1" fill="rgb(123,137,159)"/><rect x="32" y="36" width="6" height="1" fill="rgb(124,138,160)"/><rect x="38" y="36" width="1" height="1" fill="rgb(104,115,131)"/><rect x="39" y="36" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="37" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="37" width="6" height="1" fill="rgb(124,138,160)"/><rect x="16" y="37" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="37" width="1" height="1" fill="rgb(148,163,184)"/><rect x="18" y="37" width="12" height="1" fill="rgb(205,213,223)"/><rect x="30" y="37" width="1" height="1" fill="rgb(148,163,184)"/><rect x="31" y="37" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="37" width="6" height="1" fill="rgb(124,138,160)"/><rect x="38" y="37" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="38" width="4" height="1" fill="rgb(124,138,160)"/><rect x="15" y="38" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="38" width="1" height="1" fill="rgb(64,67,71)"/><rect x="17" y="38" width="1" height="1" fill="rgb(148,163,184)"/><rect x="18" y="38" width="1" height="1" fill="rgb(193,202,214)"/><rect x="19" y="38" width="10" height="1" fill="rgb(205,213,223)"/><rect x="29" y="38" width="1" height="1" fill="rgb(150,165,186)"/><rect x="30" y="38" width="1" height="1" fill="rgb(148,163,184)"/><rect x="31" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="33" y="38" width="4" height="1" fill="rgb(124,138,160)"/><rect x="37" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="10" y="39" width="6" height="1" fill="rgb(43,43,43)"/><rect x="16" y="39" width="1" height="1" fill="rgb(90,98,109)"/><rect x="17" y="39" width="2" height="1" fill="rgb(148,163,184)"/><rect x="19" y="39" width="1" height="1" fill="rgb(150,165,186)"/><rect x="20" y="39" width="8" height="1" fill="rgb(205,213,223)"/><rect x="28" y="39" width="3" height="1" fill="rgb(148,163,184)"/><rect x="31" y="39" width="1" height="1" fill="rgb(48,49,50)"/><rect x="32" y="39" width="5" height="1" fill="rgb(43,43,43)"/><rect x="37" y="39" width="1" height="1" fill="rgb(41,41,41)"/><rect x="16" y="40" width="3" height="1" fill="rgb(43,43,43)"/><rect x="19" y="40" width="1" height="1" fill="rgb(141,155,175)"/><rect x="20" y="40" width="2" height="1" fill="rgb(148,163,184)"/><rect x="22" y="40" width="4" height="1" fill="rgb(205,213,223)"/><rect x="26" y="40" width="2" height="1" fill="rgb(148,163,184)"/><rect x="28" y="40" width="1" height="1" fill="rgb(120,130,145)"/><rect x="29" y="40" width="3" height="1" fill="rgb(43,43,43)"/><rect x="18" y="41" width="1" height="1" fill="rgb(41,41,41)"/><rect x="19" y="41" width="2" height="1" fill="rgb(247,127,0)"/><rect x="21" y="41" width="6" height="1" fill="rgb(43,43,43)"/><rect x="27" y="41" width="1" height="1" fill="rgb(247,127,0)"/><rect x="28" y="41" width="1" height="1" fill="rgb(131,79,24)"/><rect x="19" y="42" width="2" height="1" fill="rgb(247,127,0)"/><rect x="27" y="42" width="2" height="1" fill="rgb(247,127,0)"/><rect x="12" y="43" width="1" height="1" fill="rgb(192,122,0)"/><rect x="18" y="43" width="4" height="1" fill="rgb(247,127,0)"/><rect x="26" y="43" width="4" height="1" fill="rgb(247,127,0)"/><rect x="38" y="43" width="1" height="1" fill="rgb(217,164,6)"/><rect x="8" y="44" width="1" height="1" fill="rgb(215,162,3)"/><rect x="9" y="44" width="2" height="1" fill="rgb(217,164,6)"/><rect x="18" y="44" width="1" height="1" fill="rgb(247,127,0)"/><rect x="21" y="44" width="1" height="1" fill="rgb(247,127,0)"/><rect x="25" y="44" width="2" height="1" fill="rgb(247,127,0)"/><rect x="29" y="44" width="1" height="1" fill="rgb(247,127,0)"/><rect x="38" y="44" width="1" height="1" fill="rgb(217,164,6)"/><rect x="9" y="45" width="1" height="1" fill="rgb(217,164,6)"/><rect x="17" y="45" width="2" height="1" fill="rgb(247,127,0)"/><rect x="21" y="45" width="2" height="1" fill="rgb(247,127,0)"/><rect x="25" y="45" width="1" height="1" fill="rgb(247,127,0)"/><rect x="29" y="45" width="2" height="1" fill="rgb(247,127,0)"/><rect x="17" y="46" width="1" height="1" fill="rgb(247,127,0)"/><rect x="22" y="46" width="1" height="1" fill="rgb(247,127,0)"/><rect x="25" y="46" width="1" height="1" fill="rgb(247,127,0)"/><rect x="30" y="46" width="1" height="1" fill="rgb(247,127,0)"/></svg>`,

  nopal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="20" y="4" width="1" height="1" fill="rgb(41,41,41)"/><rect x="21" y="4" width="6" height="1" fill="rgb(43,43,43)"/><rect x="19" y="5" width="2" height="1" fill="rgb(43,43,43)"/><rect x="21" y="5" width="6" height="1" fill="rgb(106,191,75)"/><rect x="27" y="5" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="6" width="2" height="1" fill="rgb(43,43,43)"/><rect x="20" y="6" width="8" height="1" fill="rgb(106,191,75)"/><rect x="28" y="6" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="7" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="7" width="10" height="1" fill="rgb(106,191,75)"/><rect x="29" y="7" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="7" width="1" height="1" fill="rgb(40,40,40)"/><rect x="17" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="8" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="9" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="10" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="10" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="10" width="1" height="1" fill="rgb(43,74,26)"/><rect x="16" y="11" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="11" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="11" width="1" height="1" fill="rgb(43,44,42)"/><rect x="31" y="11" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="12" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="12" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="12" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="13" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="13" width="10" height="1" fill="rgb(106,191,75)"/><rect x="29" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="13" width="1" height="1" fill="rgb(40,40,40)"/><rect x="18" y="14" width="2" height="1" fill="rgb(43,43,43)"/><rect x="20" y="14" width="1" height="1" fill="rgb(106,191,75)"/><rect x="21" y="14" width="1" height="1" fill="rgb(60,84,52)"/><rect x="22" y="14" width="4" height="1" fill="rgb(43,43,43)"/><rect x="26" y="14" width="1" height="1" fill="rgb(72,113,58)"/><rect x="27" y="14" width="1" height="1" fill="rgb(106,191,75)"/><rect x="28" y="14" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="15" width="3" height="1" fill="rgb(43,43,43)"/><rect x="22" y="15" width="1" height="1" fill="rgb(66,97,54)"/><rect x="23" y="15" width="2" height="1" fill="rgb(106,191,75)"/><rect x="25" y="15" width="1" height="1" fill="rgb(56,74,49)"/><rect x="26" y="15" width="3" height="1" fill="rgb(43,43,43)"/><rect x="6" y="16" width="1" height="1" fill="rgb(41,41,41)"/><rect x="7" y="16" width="3" height="1" fill="rgb(43,43,43)"/><rect x="13" y="16" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="16" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="16" width="9" height="1" fill="rgb(106,191,75)"/><rect x="28" y="16" width="1" height="1" fill="rgb(105,188,74)"/><rect x="29" y="16" width="2" height="1" fill="rgb(43,43,43)"/><rect x="34" y="16" width="1" height="1" fill="rgb(43,74,26)"/><rect x="38" y="16" width="3" height="1" fill="rgb(43,43,43)"/><rect x="5" y="17" width="2" height="1" fill="rgb(43,43,43)"/><rect x="7" y="17" width="2" height="1" fill="rgb(78,154,47)"/><rect x="9" y="17" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="17" width="1" height="1" fill="rgb(40,70,25)"/><rect x="16" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="17" width="1" height="1" fill="rgb(71,110,57)"/><rect x="18" y="17" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="17" width="1" height="1" fill="rgb(43,44,43)"/><rect x="31" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="17" width="1" height="1" fill="rgb(40,72,24)"/><rect x="37" y="17" width="2" height="1" fill="rgb(43,43,43)"/><rect x="39" y="17" width="1" height="1" fill="rgb(78,154,47)"/><rect x="40" y="17" width="1" height="1" fill="rgb(77,153,47)"/><rect x="41" y="17" width="2" height="1" fill="rgb(43,43,43)"/><rect x="4" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="6" y="18" width="4" height="1" fill="rgb(78,154,47)"/><rect x="10" y="18" width="1" height="1" fill="rgb(74,142,45)"/><rect x="11" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="18" width="1" height="1" fill="rgb(40,71,23)"/><rect x="15" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="18" width="15" height="1" fill="rgb(106,191,75)"/><rect x="31" y="18" width="1" height="1" fill="rgb(105,188,74)"/><rect x="32" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="18" width="1" height="1" fill="rgb(41,71,24)"/><rect x="36" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="18" width="5" height="1" fill="rgb(78,154,47)"/><rect x="42" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="3" y="19" width="1" height="1" fill="rgb(41,41,41)"/><rect x="4" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="19" width="6" height="1" fill="rgb(78,154,47)"/><rect x="11" y="19" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="19" width="17" height="1" fill="rgb(106,191,75)"/><rect x="32" y="19" width="1" height="1" fill="rgb(103,186,73)"/><rect x="33" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="35" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="19" width="1" height="1" fill="rgb(55,83,43)"/><rect x="37" y="19" width="6" height="1" fill="rgb(78,154,47)"/><rect x="43" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="20" width="8" height="1" fill="rgb(78,154,47)"/><rect x="12" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="20" width="1" height="1" fill="rgb(83,137,63)"/><rect x="15" y="20" width="18" height="1" fill="rgb(106,191,75)"/><rect x="33" y="20" width="3" height="1" fill="rgb(43,43,43)"/><rect x="36" y="20" width="7" height="1" fill="rgb(78,154,47)"/><rect x="43" y="20" width="1" height="1" fill="rgb(76,149,46)"/><rect x="44" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="21" width="8" height="1" fill="rgb(78,154,47)"/><rect x="12" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="21" width="20" height="1" fill="rgb(106,191,75)"/><rect x="34" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="36" y="21" width="8" height="1" fill="rgb(78,154,47)"/><rect x="44" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="2" y="22" width="1" height="1" fill="rgb(41,41,41)"/><rect x="3" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="22" width="8" height="1" fill="rgb(78,154,47)"/><rect x="12" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="22" width="22" height="1" fill="rgb(106,191,75)"/><rect x="35" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="22" width="8" height="1" fill="rgb(78,154,47)"/><rect x="44" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="2" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="23" width="1" height="1" fill="rgb(59,98,44)"/><rect x="4" y="23" width="7" height="1" fill="rgb(78,154,47)"/><rect x="11" y="23" width="1" height="1" fill="rgb(62,105,45)"/><rect x="12" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="23" width="6" height="1" fill="rgb(106,191,75)"/><rect x="19" y="23" width="1" height="1" fill="rgb(17,17,17)"/><rect x="20" y="23" width="1" height="1" fill="rgb(80,142,56)"/><rect x="21" y="23" width="6" height="1" fill="rgb(106,191,75)"/><rect x="27" y="23" width="1" height="1" fill="rgb(33,49,27)"/><rect x="28" y="23" width="1" height="1" fill="rgb(17,17,17)"/><rect x="29" y="23" width="6" height="1" fill="rgb(106,191,75)"/><rect x="35" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="23" width="8" height="1" fill="rgb(78,154,47)"/><rect x="44" y="23" width="2" height="1" fill="rgb(43,43,43)"/><rect x="2" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="24" width="6" height="1" fill="rgb(78,154,47)"/><rect x="9" y="24" width="2" height="1" fill="rgb(43,74,26)"/><rect x="11" y="24" width="1" height="1" fill="rgb(43,55,35)"/><rect x="12" y="24" width="1" height="1" fill="rgb(105,188,74)"/><rect x="13" y="24" width="5" height="1" fill="rgb(106,191,75)"/><rect x="18" y="24" width="2" height="1" fill="rgb(17,17,17)"/><rect x="20" y="24" width="1" height="1" fill="rgb(255,255,255)"/><rect x="21" y="24" width="6" height="1" fill="rgb(106,191,75)"/><rect x="27" y="24" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="24" width="1" height="1" fill="rgb(255,255,255)"/><rect x="29" y="24" width="1" height="1" fill="rgb(17,17,17)"/><rect x="30" y="24" width="5" height="1" fill="rgb(106,191,75)"/><rect x="35" y="24" width="1" height="1" fill="rgb(49,58,46)"/><rect x="36" y="24" width="1" height="1" fill="rgb(43,55,35)"/><rect x="37" y="24" width="7" height="1" fill="rgb(78,154,47)"/><rect x="44" y="24" width="1" height="1" fill="rgb(44,48,43)"/><rect x="45" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="2" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="25" width="8" height="1" fill="rgb(78,154,47)"/><rect x="11" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="25" width="6" height="1" fill="rgb(106,191,75)"/><rect x="18" y="25" width="3" height="1" fill="rgb(17,17,17)"/><rect x="21" y="25" width="6" height="1" fill="rgb(106,191,75)"/><rect x="27" y="25" width="3" height="1" fill="rgb(17,17,17)"/><rect x="30" y="25" width="6" height="1" fill="rgb(106,191,75)"/><rect x="36" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="25" width="1" height="1" fill="rgb(57,109,35)"/><rect x="38" y="25" width="1" height="1" fill="rgb(43,74,26)"/><rect x="39" y="25" width="5" height="1" fill="rgb(78,154,47)"/><rect x="44" y="25" width="1" height="1" fill="rgb(43,44,43)"/><rect x="45" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="2" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="26" width="1" height="1" fill="rgb(53,76,44)"/><rect x="4" y="26" width="7" height="1" fill="rgb(78,154,47)"/><rect x="11" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="26" width="7" height="1" fill="rgb(106,191,75)"/><rect x="19" y="26" width="1" height="1" fill="rgb(48,78,37)"/><rect x="20" y="26" width="8" height="1" fill="rgb(106,191,75)"/><rect x="28" y="26" width="1" height="1" fill="rgb(59,98,44)"/><rect x="29" y="26" width="7" height="1" fill="rgb(106,191,75)"/><rect x="36" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="26" width="7" height="1" fill="rgb(78,154,47)"/><rect x="44" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="45" y="26" width="1" height="1" fill="rgb(41,41,41)"/><rect x="2" y="27" width="1" height="1" fill="rgb(42,42,42)"/><rect x="3" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="27" width="6" height="1" fill="rgb(78,154,47)"/><rect x="10" y="27" width="1" height="1" fill="rgb(64,110,45)"/><rect x="11" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="27" width="24" height="1" fill="rgb(106,191,75)"/><rect x="36" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="27" width="7" height="1" fill="rgb(78,154,47)"/><rect x="44" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="28" width="6" height="1" fill="rgb(78,154,47)"/><rect x="10" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="28" width="24" height="1" fill="rgb(106,191,75)"/><rect x="36" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="28" width="1" height="1" fill="rgb(74,142,45)"/><rect x="38" y="28" width="6" height="1" fill="rgb(78,154,47)"/><rect x="44" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="29" width="6" height="1" fill="rgb(78,154,47)"/><rect x="10" y="29" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="29" width="3" height="1" fill="rgb(106,191,75)"/><rect x="15" y="29" width="3" height="1" fill="rgb(226,165,165)"/><rect x="18" y="29" width="1" height="1" fill="rgb(201,171,146)"/><rect x="19" y="29" width="10" height="1" fill="rgb(106,191,75)"/><rect x="29" y="29" width="4" height="1" fill="rgb(226,165,165)"/><rect x="33" y="29" width="3" height="1" fill="rgb(106,191,75)"/><rect x="36" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="29" width="1" height="1" fill="rgb(62,105,45)"/><rect x="38" y="29" width="5" height="1" fill="rgb(78,154,47)"/><rect x="43" y="29" width="1" height="1" fill="rgb(51,71,44)"/><rect x="44" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="30" width="5" height="1" fill="rgb(78,154,47)"/><rect x="10" y="30" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="30" width="3" height="1" fill="rgb(106,191,75)"/><rect x="15" y="30" width="4" height="1" fill="rgb(226,165,165)"/><rect x="19" y="30" width="10" height="1" fill="rgb(106,191,75)"/><rect x="29" y="30" width="4" height="1" fill="rgb(226,165,165)"/><rect x="33" y="30" width="3" height="1" fill="rgb(106,191,75)"/><rect x="36" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="30" width="1" height="1" fill="rgb(67,119,46)"/><rect x="38" y="30" width="5" height="1" fill="rgb(78,154,47)"/><rect x="43" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="31" width="2" height="1" fill="rgb(43,43,43)"/><rect x="6" y="31" width="4" height="1" fill="rgb(78,154,47)"/><rect x="10" y="31" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="31" width="8" height="1" fill="rgb(106,191,75)"/><rect x="20" y="31" width="8" height="1" fill="rgb(122,15,51)"/><rect x="28" y="31" width="8" height="1" fill="rgb(106,191,75)"/><rect x="36" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="31" width="1" height="1" fill="rgb(53,76,44)"/><rect x="38" y="31" width="4" height="1" fill="rgb(78,154,47)"/><rect x="42" y="31" width="2" height="1" fill="rgb(43,43,43)"/><rect x="5" y="32" width="7" height="1" fill="rgb(43,43,43)"/><rect x="12" y="32" width="6" height="1" fill="rgb(106,191,75)"/><rect x="18" y="32" width="2" height="1" fill="rgb(122,15,51)"/><rect x="20" y="32" width="8" height="1" fill="rgb(216,30,91)"/><rect x="28" y="32" width="2" height="1" fill="rgb(122,15,51)"/><rect x="30" y="32" width="6" height="1" fill="rgb(106,191,75)"/><rect x="36" y="32" width="3" height="1" fill="rgb(43,43,43)"/><rect x="39" y="32" width="1" height="1" fill="rgb(44,45,43)"/><rect x="40" y="32" width="3" height="1" fill="rgb(43,43,43)"/><rect x="7" y="33" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="33" width="7" height="1" fill="rgb(106,191,75)"/><rect x="19" y="33" width="1" height="1" fill="rgb(122,15,51)"/><rect x="20" y="33" width="1" height="1" fill="rgb(216,30,91)"/><rect x="21" y="33" width="1" height="1" fill="rgb(184,24,77)"/><rect x="22" y="33" width="4" height="1" fill="rgb(122,15,51)"/><rect x="26" y="33" width="1" height="1" fill="rgb(194,26,82)"/><rect x="27" y="33" width="1" height="1" fill="rgb(216,30,91)"/><rect x="28" y="33" width="1" height="1" fill="rgb(122,15,51)"/><rect x="29" y="33" width="7" height="1" fill="rgb(106,191,75)"/><rect x="36" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="39" y="33" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="34" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="34" width="8" height="1" fill="rgb(106,191,75)"/><rect x="20" y="34" width="2" height="1" fill="rgb(122,15,51)"/><rect x="22" y="34" width="4" height="1" fill="rgb(216,30,91)"/><rect x="26" y="34" width="2" height="1" fill="rgb(122,15,51)"/><rect x="28" y="34" width="8" height="1" fill="rgb(106,191,75)"/><rect x="36" y="34" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="35" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="35" width="9" height="1" fill="rgb(106,191,75)"/><rect x="22" y="35" width="4" height="1" fill="rgb(122,15,51)"/><rect x="26" y="35" width="9" height="1" fill="rgb(106,191,75)"/><rect x="35" y="35" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="35" width="1" height="1" fill="rgb(40,40,40)"/><rect x="12" y="36" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="36" width="22" height="1" fill="rgb(106,191,75)"/><rect x="35" y="36" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="37" width="1" height="1" fill="rgb(43,74,26)"/><rect x="13" y="37" width="1" height="1" fill="rgb(43,44,43)"/><rect x="14" y="37" width="3" height="1" fill="rgb(106,191,75)"/><rect x="17" y="37" width="1" height="1" fill="rgb(60,107,39)"/><rect x="18" y="37" width="12" height="1" fill="rgb(106,191,75)"/><rect x="30" y="37" width="1" height="1" fill="rgb(43,74,26)"/><rect x="31" y="37" width="3" height="1" fill="rgb(106,191,75)"/><rect x="34" y="37" width="1" height="1" fill="rgb(43,43,43)"/><rect x="35" y="37" width="1" height="1" fill="rgb(43,74,26)"/><rect x="10" y="38" width="1" height="1" fill="rgb(43,74,26)"/><rect x="11" y="38" width="1" height="1" fill="rgb(41,72,24)"/><rect x="13" y="38" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="38" width="2" height="1" fill="rgb(106,191,75)"/><rect x="16" y="38" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="38" width="13" height="1" fill="rgb(106,191,75)"/><rect x="30" y="38" width="1" height="1" fill="rgb(66,117,45)"/><rect x="31" y="38" width="1" height="1" fill="rgb(43,74,26)"/><rect x="32" y="38" width="2" height="1" fill="rgb(106,191,75)"/><rect x="34" y="38" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="38" width="1" height="1" fill="rgb(43,74,26)"/><rect x="37" y="38" width="1" height="1" fill="rgb(41,71,24)"/><rect x="13" y="39" width="1" height="1" fill="rgb(41,41,41)"/><rect x="14" y="39" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="39" width="1" height="1" fill="rgb(106,191,75)"/><rect x="16" y="39" width="1" height="1" fill="rgb(43,74,26)"/><rect x="17" y="39" width="14" height="1" fill="rgb(106,191,75)"/><rect x="31" y="39" width="1" height="1" fill="rgb(43,74,26)"/><rect x="32" y="39" width="1" height="1" fill="rgb(106,191,75)"/><rect x="33" y="39" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="40" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="40" width="1" height="1" fill="rgb(43,74,26)"/><rect x="16" y="40" width="16" height="1" fill="rgb(106,191,75)"/><rect x="32" y="40" width="1" height="1" fill="rgb(42,62,32)"/><rect x="33" y="40" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="41" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="41" width="14" height="1" fill="rgb(106,191,75)"/><rect x="31" y="41" width="2" height="1" fill="rgb(43,43,43)"/><rect x="16" y="42" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="42" width="1" height="1" fill="rgb(85,142,64)"/><rect x="19" y="42" width="10" height="1" fill="rgb(106,191,75)"/><rect x="29" y="42" width="1" height="1" fill="rgb(49,58,46)"/><rect x="30" y="42" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="42" width="1" height="1" fill="rgb(41,42,41)"/><rect x="18" y="43" width="3" height="1" fill="rgb(43,43,43)"/><rect x="21" y="43" width="6" height="1" fill="rgb(106,191,75)"/><rect x="27" y="43" width="3" height="1" fill="rgb(43,43,43)"/><rect x="20" y="44" width="3" height="1" fill="rgb(43,43,43)"/><rect x="23" y="44" width="1" height="1" fill="rgb(43,44,42)"/><rect x="24" y="44" width="4" height="1" fill="rgb(43,43,43)"/></svg>`,

  machete: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="39" y="7" width="2" height="1" fill="rgb(43,43,43)"/><rect x="37" y="8" width="3" height="1" fill="rgb(43,43,43)"/><rect x="40" y="8" width="1" height="1" fill="rgb(141,151,159)"/><rect x="41" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="35" y="9" width="2" height="1" fill="rgb(43,43,43)"/><rect x="37" y="9" width="1" height="1" fill="rgb(64,65,65)"/><rect x="38" y="9" width="1" height="1" fill="rgb(238,242,245)"/><rect x="39" y="9" width="1" height="1" fill="rgb(183,191,200)"/><rect x="40" y="9" width="2" height="1" fill="rgb(141,151,159)"/><rect x="42" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="10" width="1" height="1" fill="rgb(41,41,41)"/><rect x="34" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="35" y="10" width="1" height="1" fill="rgb(96,76,61)"/><rect x="36" y="10" width="2" height="1" fill="rgb(238,242,245)"/><rect x="38" y="10" width="1" height="1" fill="rgb(166,146,134)"/><rect x="39" y="10" width="1" height="1" fill="rgb(183,191,200)"/><rect x="40" y="10" width="3" height="1" fill="rgb(141,151,159)"/><rect x="43" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="11" width="1" height="1" fill="rgb(40,40,40)"/><rect x="32" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="11" width="1" height="1" fill="rgb(64,65,65)"/><rect x="34" y="11" width="2" height="1" fill="rgb(238,242,245)"/><rect x="36" y="11" width="3" height="1" fill="rgb(142,87,46)"/><rect x="39" y="11" width="3" height="1" fill="rgb(183,191,200)"/><rect x="42" y="11" width="1" height="1" fill="rgb(162,169,177)"/><rect x="43" y="11" width="1" height="1" fill="rgb(141,151,159)"/><rect x="44" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="12" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="12" width="1" height="1" fill="rgb(64,65,65)"/><rect x="32" y="12" width="2" height="1" fill="rgb(238,242,245)"/><rect x="34" y="12" width="4" height="1" fill="rgb(142,87,46)"/><rect x="38" y="12" width="1" height="1" fill="rgb(163,137,120)"/><rect x="39" y="12" width="5" height="1" fill="rgb(183,191,200)"/><rect x="44" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="24" y="13" width="2" height="1" fill="rgb(43,43,43)"/><rect x="28" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="29" y="13" width="1" height="1" fill="rgb(60,60,61)"/><rect x="30" y="13" width="2" height="1" fill="rgb(238,242,245)"/><rect x="32" y="13" width="2" height="1" fill="rgb(183,191,200)"/><rect x="34" y="13" width="1" height="1" fill="rgb(172,163,158)"/><rect x="35" y="13" width="2" height="1" fill="rgb(142,87,46)"/><rect x="37" y="13" width="1" height="1" fill="rgb(183,191,200)"/><rect x="38" y="13" width="1" height="1" fill="rgb(175,174,175)"/><rect x="39" y="13" width="1" height="1" fill="rgb(115,71,36)"/><rect x="40" y="13" width="2" height="1" fill="rgb(183,191,200)"/><rect x="42" y="13" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="14" width="5" height="1" fill="rgb(43,43,43)"/><rect x="30" y="14" width="3" height="1" fill="rgb(130,80,40)"/><rect x="33" y="14" width="7" height="1" fill="rgb(183,191,200)"/><rect x="40" y="14" width="3" height="1" fill="rgb(43,43,43)"/><rect x="24" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="25" y="15" width="1" height="1" fill="rgb(60,60,61)"/><rect x="26" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="27" y="15" width="1" height="1" fill="rgb(90,92,95)"/><rect x="28" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="29" y="15" width="1" height="1" fill="rgb(255,255,255)"/><rect x="30" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="15" width="1" height="1" fill="rgb(180,174,171)"/><rect x="32" y="15" width="6" height="1" fill="rgb(183,191,200)"/><rect x="38" y="15" width="1" height="1" fill="rgb(162,169,177)"/><rect x="39" y="15" width="2" height="1" fill="rgb(43,43,43)"/><rect x="22" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="16" width="1" height="1" fill="rgb(60,60,61)"/><rect x="24" y="16" width="2" height="1" fill="rgb(238,242,245)"/><rect x="26" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="27" y="16" width="2" height="1" fill="rgb(255,255,255)"/><rect x="29" y="16" width="1" height="1" fill="rgb(51,51,52)"/><rect x="30" y="16" width="1" height="1" fill="rgb(255,255,255)"/><rect x="31" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="16" width="5" height="1" fill="rgb(183,191,200)"/><rect x="37" y="16" width="2" height="1" fill="rgb(43,43,43)"/><rect x="20" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="21" y="17" width="1" height="1" fill="rgb(60,60,61)"/><rect x="22" y="17" width="2" height="1" fill="rgb(238,242,245)"/><rect x="24" y="17" width="2" height="1" fill="rgb(183,191,200)"/><rect x="26" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="27" y="17" width="1" height="1" fill="rgb(255,255,255)"/><rect x="28" y="17" width="3" height="1" fill="rgb(17,17,17)"/><rect x="31" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="17" width="1" height="1" fill="rgb(181,101,29)"/><rect x="33" y="17" width="2" height="1" fill="rgb(183,191,200)"/><rect x="35" y="17" width="2" height="1" fill="rgb(43,43,43)"/><rect x="37" y="17" width="1" height="1" fill="rgb(41,41,41)"/><rect x="18" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="18" width="1" height="1" fill="rgb(60,60,61)"/><rect x="20" y="18" width="2" height="1" fill="rgb(238,242,245)"/><rect x="22" y="18" width="4" height="1" fill="rgb(183,191,200)"/><rect x="26" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="27" y="18" width="1" height="1" fill="rgb(255,255,255)"/><rect x="28" y="18" width="1" height="1" fill="rgb(147,149,151)"/><rect x="29" y="18" width="1" height="1" fill="rgb(17,17,17)"/><rect x="30" y="18" width="1" height="1" fill="rgb(48,46,44)"/><rect x="31" y="18" width="1" height="1" fill="rgb(84,60,38)"/><rect x="32" y="18" width="1" height="1" fill="rgb(181,101,29)"/><rect x="33" y="18" width="1" height="1" fill="rgb(76,77,79)"/><rect x="34" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="19" width="4" height="1" fill="rgb(43,43,43)"/><rect x="17" y="19" width="1" height="1" fill="rgb(51,51,52)"/><rect x="18" y="19" width="2" height="1" fill="rgb(238,242,245)"/><rect x="20" y="19" width="4" height="1" fill="rgb(183,191,200)"/><rect x="24" y="19" width="3" height="1" fill="rgb(138,75,29)"/><rect x="27" y="19" width="4" height="1" fill="rgb(43,43,43)"/><rect x="31" y="19" width="2" height="1" fill="rgb(181,101,29)"/><rect x="33" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="20" width="1" height="1" fill="rgb(116,71,33)"/><rect x="14" y="20" width="3" height="1" fill="rgb(122,74,33)"/><rect x="17" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="20" width="7" height="1" fill="rgb(183,191,200)"/><rect x="25" y="20" width="1" height="1" fill="rgb(181,110,46)"/><rect x="26" y="20" width="2" height="1" fill="rgb(138,75,29)"/><rect x="28" y="20" width="1" height="1" fill="rgb(130,80,40)"/><rect x="29" y="20" width="1" height="1" fill="rgb(138,75,29)"/><rect x="30" y="20" width="1" height="1" fill="rgb(172,98,32)"/><rect x="31" y="20" width="3" height="1" fill="rgb(181,101,29)"/><rect x="11" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="21" width="1" height="1" fill="rgb(116,71,33)"/><rect x="13" y="21" width="5" height="1" fill="rgb(122,74,33)"/><rect x="18" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="21" width="4" height="1" fill="rgb(181,101,29)"/><rect x="23" y="21" width="2" height="1" fill="rgb(142,87,46)"/><rect x="25" y="21" width="1" height="1" fill="rgb(183,191,200)"/><rect x="26" y="21" width="4" height="1" fill="rgb(138,75,29)"/><rect x="30" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="21" width="1" height="1" fill="rgb(181,101,29)"/><rect x="10" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="22" width="1" height="1" fill="rgb(116,71,33)"/><rect x="12" y="22" width="6" height="1" fill="rgb(122,74,33)"/><rect x="18" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="22" width="1" height="1" fill="rgb(183,191,200)"/><rect x="20" y="22" width="2" height="1" fill="rgb(142,87,46)"/><rect x="22" y="22" width="1" height="1" fill="rgb(181,101,29)"/><rect x="23" y="22" width="1" height="1" fill="rgb(148,89,43)"/><rect x="24" y="22" width="1" height="1" fill="rgb(142,87,46)"/><rect x="25" y="22" width="1" height="1" fill="rgb(183,191,200)"/><rect x="26" y="22" width="1" height="1" fill="rgb(162,169,177)"/><rect x="27" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="28" y="22" width="1" height="1" fill="rgb(138,75,29)"/><rect x="33" y="22" width="1" height="1" fill="rgb(181,101,29)"/><rect x="9" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="23" width="1" height="1" fill="rgb(116,71,33)"/><rect x="11" y="23" width="1" height="1" fill="rgb(122,74,33)"/><rect x="12" y="23" width="1" height="1" fill="rgb(105,62,27)"/><rect x="13" y="23" width="1" height="1" fill="rgb(92,53,23)"/><rect x="14" y="23" width="3" height="1" fill="rgb(122,74,33)"/><rect x="17" y="23" width="2" height="1" fill="rgb(43,43,43)"/><rect x="19" y="23" width="1" height="1" fill="rgb(115,71,36)"/><rect x="20" y="23" width="4" height="1" fill="rgb(142,87,46)"/><rect x="24" y="23" width="1" height="1" fill="rgb(183,191,200)"/><rect x="25" y="23" width="2" height="1" fill="rgb(43,43,43)"/><rect x="28" y="23" width="1" height="1" fill="rgb(136,73,27)"/><rect x="33" y="23" width="1" height="1" fill="rgb(181,101,29)"/><rect x="8" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="24" width="1" height="1" fill="rgb(116,71,33)"/><rect x="10" y="24" width="1" height="1" fill="rgb(122,74,33)"/><rect x="11" y="24" width="1" height="1" fill="rgb(105,62,27)"/><rect x="12" y="24" width="1" height="1" fill="rgb(92,53,23)"/><rect x="13" y="24" width="3" height="1" fill="rgb(122,74,33)"/><rect x="16" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="24" width="1" height="1" fill="rgb(41,41,41)"/><rect x="19" y="24" width="2" height="1" fill="rgb(43,43,43)"/><rect x="21" y="24" width="2" height="1" fill="rgb(183,191,200)"/><rect x="23" y="24" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="24" width="1" height="1" fill="rgb(41,41,41)"/><rect x="7" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="25" width="1" height="1" fill="rgb(116,71,33)"/><rect x="9" y="25" width="2" height="1" fill="rgb(122,74,33)"/><rect x="11" y="25" width="1" height="1" fill="rgb(92,53,23)"/><rect x="12" y="25" width="3" height="1" fill="rgb(122,74,33)"/><rect x="15" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="25" width="1" height="1" fill="rgb(41,41,41)"/><rect x="20" y="25" width="4" height="1" fill="rgb(43,43,43)"/><rect x="6" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="26" width="1" height="1" fill="rgb(116,71,33)"/><rect x="8" y="26" width="1" height="1" fill="rgb(122,74,33)"/><rect x="9" y="26" width="1" height="1" fill="rgb(105,62,27)"/><rect x="10" y="26" width="1" height="1" fill="rgb(92,53,23)"/><rect x="11" y="26" width="3" height="1" fill="rgb(122,74,33)"/><rect x="14" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="26" width="1" height="1" fill="rgb(41,41,41)"/><rect x="5" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="6" y="27" width="1" height="1" fill="rgb(116,71,33)"/><rect x="7" y="27" width="1" height="1" fill="rgb(122,74,33)"/><rect x="8" y="27" width="1" height="1" fill="rgb(105,62,27)"/><rect x="9" y="27" width="1" height="1" fill="rgb(92,53,23)"/><rect x="10" y="27" width="3" height="1" fill="rgb(122,74,33)"/><rect x="13" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="27" width="1" height="1" fill="rgb(41,41,41)"/><rect x="4" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="28" width="1" height="1" fill="rgb(116,71,33)"/><rect x="6" y="28" width="2" height="1" fill="rgb(122,74,33)"/><rect x="8" y="28" width="1" height="1" fill="rgb(92,53,23)"/><rect x="9" y="28" width="3" height="1" fill="rgb(122,74,33)"/><rect x="12" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="28" width="1" height="1" fill="rgb(45,49,47)"/><rect x="4" y="29" width="1" height="1" fill="rgb(48,46,44)"/><rect x="5" y="29" width="2" height="1" fill="rgb(122,74,33)"/><rect x="7" y="29" width="1" height="1" fill="rgb(92,53,23)"/><rect x="8" y="29" width="3" height="1" fill="rgb(122,74,33)"/><rect x="11" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="29" width="1" height="1" fill="rgb(45,49,47)"/><rect x="15" y="29" width="3" height="1" fill="rgb(125,207,165)"/><rect x="3" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="30" width="2" height="1" fill="rgb(122,74,33)"/><rect x="6" y="30" width="2" height="1" fill="rgb(92,53,23)"/><rect x="8" y="30" width="2" height="1" fill="rgb(122,74,33)"/><rect x="10" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="30" width="1" height="1" fill="rgb(51,56,53)"/><rect x="13" y="30" width="2" height="1" fill="rgb(125,208,166)"/><rect x="15" y="30" width="4" height="1" fill="rgb(125,207,165)"/><rect x="3" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="31" width="1" height="1" fill="rgb(122,74,33)"/><rect x="5" y="31" width="2" height="1" fill="rgb(92,53,23)"/><rect x="7" y="31" width="2" height="1" fill="rgb(122,74,33)"/><rect x="9" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="31" width="1" height="1" fill="rgb(51,56,53)"/><rect x="12" y="31" width="1" height="1" fill="rgb(126,207,166)"/><rect x="13" y="31" width="1" height="1" fill="rgb(125,208,166)"/><rect x="14" y="31" width="1" height="1" fill="rgb(125,208,167)"/><rect x="15" y="31" width="5" height="1" fill="rgb(125,207,165)"/><rect x="4" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="32" width="3" height="1" fill="rgb(122,74,33)"/><rect x="8" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="32" width="1" height="1" fill="rgb(45,49,47)"/><rect x="12" y="32" width="2" height="1" fill="rgb(125,208,166)"/><rect x="14" y="32" width="1" height="1" fill="rgb(125,207,165)"/><rect x="15" y="32" width="3" height="1" fill="rgb(159,224,193)"/><rect x="18" y="32" width="1" height="1" fill="rgb(127,209,167)"/><rect x="19" y="32" width="1" height="1" fill="rgb(125,207,165)"/><rect x="5" y="33" width="3" height="1" fill="rgb(43,43,43)"/><rect x="8" y="33" width="1" height="1" fill="rgb(99,155,128)"/><rect x="10" y="33" width="1" height="1" fill="rgb(126,208,168)"/><rect x="11" y="33" width="1" height="1" fill="rgb(125,207,167)"/><rect x="12" y="33" width="1" height="1" fill="rgb(125,208,166)"/><rect x="13" y="33" width="1" height="1" fill="rgb(125,207,165)"/><rect x="14" y="33" width="1" height="1" fill="rgb(158,224,192)"/><rect x="15" y="33" width="3" height="1" fill="rgb(159,224,193)"/><rect x="18" y="33" width="3" height="1" fill="rgb(125,207,165)"/><rect x="10" y="34" width="2" height="1" fill="rgb(125,207,167)"/><rect x="12" y="34" width="3" height="1" fill="rgb(125,207,165)"/><rect x="15" y="34" width="1" height="1" fill="rgb(158,224,192)"/><rect x="16" y="34" width="1" height="1" fill="rgb(159,224,193)"/><rect x="17" y="34" width="1" height="1" fill="rgb(158,224,192)"/><rect x="18" y="34" width="2" height="1" fill="rgb(125,207,165)"/><rect x="22" y="34" width="2" height="1" fill="rgb(159,224,193)"/><rect x="24" y="34" width="2" height="1" fill="rgb(155,223,190)"/><rect x="12" y="35" width="1" height="1" fill="rgb(127,209,167)"/><rect x="13" y="35" width="3" height="1" fill="rgb(125,207,165)"/><rect x="16" y="35" width="1" height="1" fill="rgb(126,208,167)"/><rect x="17" y="35" width="3" height="1" fill="rgb(125,207,165)"/><rect x="22" y="35" width="1" height="1" fill="rgb(159,224,193)"/><rect x="23" y="35" width="1" height="1" fill="rgb(153,222,189)"/><rect x="24" y="35" width="2" height="1" fill="rgb(155,223,190)"/><rect x="13" y="36" width="6" height="1" fill="rgb(125,207,165)"/><rect x="22" y="36" width="1" height="1" fill="rgb(159,224,193)"/><rect x="23" y="36" width="2" height="1" fill="rgb(155,223,190)"/><rect x="25" y="36" width="1" height="1" fill="rgb(151,220,186)"/><rect x="30" y="36" width="1" height="1" fill="rgb(125,208,166)"/><rect x="9" y="37" width="1" height="1" fill="rgb(125,208,166)"/><rect x="14" y="37" width="4" height="1" fill="rgb(125,207,165)"/><rect x="23" y="37" width="2" height="1" fill="rgb(125,207,167)"/><rect x="29" y="37" width="2" height="1" fill="rgb(124,206,166)"/><rect x="23" y="38" width="1" height="1" fill="rgb(125,207,167)"/><rect x="24" y="38" width="1" height="1" fill="rgb(126,208,168)"/><rect x="28" y="38" width="2" height="1" fill="rgb(124,206,166)"/><rect x="28" y="39" width="2" height="1" fill="rgb(124,206,166)"/><rect x="28" y="40" width="1" height="1" fill="rgb(124,208,166)"/></svg>`,

  banana: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="10" y="3" width="2" height="1" fill="rgb(0,0,0)"/><rect x="10" y="4" width="1" height="1" fill="rgb(0,0,0)"/><rect x="11" y="4" width="1" height="1" fill="rgb(92,67,38)"/><rect x="12" y="4" width="5" height="1" fill="rgb(0,0,0)"/><rect x="11" y="5" width="1" height="1" fill="rgb(0,0,0)"/><rect x="12" y="5" width="3" height="1" fill="rgb(92,67,38)"/><rect x="15" y="5" width="1" height="1" fill="rgb(0,0,0)"/><rect x="11" y="6" width="1" height="1" fill="rgb(0,0,0)"/><rect x="12" y="6" width="3" height="1" fill="rgb(92,67,38)"/><rect x="15" y="6" width="1" height="1" fill="rgb(0,0,0)"/><rect x="12" y="7" width="1" height="1" fill="rgb(0,0,0)"/><rect x="13" y="7" width="1" height="1" fill="rgb(92,67,38)"/><rect x="14" y="7" width="5" height="1" fill="rgb(0,0,0)"/><rect x="12" y="8" width="1" height="1" fill="rgb(0,0,0)"/><rect x="13" y="8" width="1" height="1" fill="rgb(6,5,2)"/><rect x="14" y="8" width="1" height="1" fill="rgb(2,2,2)"/><rect x="15" y="8" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="8" width="2" height="1" fill="rgb(61,61,70)"/><rect x="18" y="8" width="1" height="1" fill="rgb(26,26,28)"/><rect x="19" y="8" width="3" height="1" fill="rgb(0,0,0)"/><rect x="13" y="9" width="1" height="1" fill="rgb(0,0,0)"/><rect x="14" y="9" width="3" height="1" fill="rgb(28,28,30)"/><rect x="17" y="9" width="1" height="1" fill="rgb(54,54,62)"/><rect x="18" y="9" width="3" height="1" fill="rgb(61,61,70)"/><rect x="21" y="9" width="1" height="1" fill="rgb(14,14,15)"/><rect x="22" y="9" width="3" height="1" fill="rgb(0,0,0)"/><rect x="13" y="10" width="2" height="1" fill="rgb(0,0,0)"/><rect x="15" y="10" width="4" height="1" fill="rgb(28,28,30)"/><rect x="19" y="10" width="1" height="1" fill="rgb(43,43,51)"/><rect x="20" y="10" width="1" height="1" fill="rgb(59,59,68)"/><rect x="21" y="10" width="2" height="1" fill="rgb(61,61,70)"/><rect x="23" y="10" width="1" height="1" fill="rgb(32,32,35)"/><rect x="24" y="10" width="2" height="1" fill="rgb(0,0,0)"/><rect x="26" y="10" width="1" height="1" fill="rgb(1,1,1)"/><rect x="14" y="11" width="2" height="1" fill="rgb(0,0,0)"/><rect x="16" y="11" width="4" height="1" fill="rgb(28,28,30)"/><rect x="20" y="11" width="1" height="1" fill="rgb(35,35,39)"/><rect x="21" y="11" width="2" height="1" fill="rgb(43,43,51)"/><rect x="23" y="11" width="2" height="1" fill="rgb(61,61,70)"/><rect x="25" y="11" width="1" height="1" fill="rgb(45,45,51)"/><rect x="26" y="11" width="2" height="1" fill="rgb(0,0,0)"/><rect x="15" y="12" width="1" height="1" fill="rgb(0,0,0)"/><rect x="16" y="12" width="7" height="1" fill="rgb(28,28,30)"/><rect x="23" y="12" width="2" height="1" fill="rgb(43,43,51)"/><rect x="25" y="12" width="2" height="1" fill="rgb(61,61,70)"/><rect x="27" y="12" width="1" height="1" fill="rgb(28,28,30)"/><rect x="28" y="12" width="2" height="1" fill="rgb(0,0,0)"/><rect x="16" y="13" width="1" height="1" fill="rgb(0,0,0)"/><rect x="17" y="13" width="8" height="1" fill="rgb(28,28,30)"/><rect x="25" y="13" width="1" height="1" fill="rgb(43,43,51)"/><rect x="26" y="13" width="1" height="1" fill="rgb(40,40,45)"/><rect x="27" y="13" width="2" height="1" fill="rgb(61,61,70)"/><rect x="29" y="13" width="1" height="1" fill="rgb(4,3,4)"/><rect x="30" y="13" width="2" height="1" fill="rgb(0,0,0)"/><rect x="16" y="14" width="2" height="1" fill="rgb(0,0,0)"/><rect x="18" y="14" width="8" height="1" fill="rgb(28,28,30)"/><rect x="26" y="14" width="1" height="1" fill="rgb(32,32,36)"/><rect x="27" y="14" width="1" height="1" fill="rgb(43,43,51)"/><rect x="28" y="14" width="1" height="1" fill="rgb(59,59,68)"/><rect x="29" y="14" width="1" height="1" fill="rgb(61,61,70)"/><rect x="30" y="14" width="1" height="1" fill="rgb(32,32,35)"/><rect x="31" y="14" width="2" height="1" fill="rgb(0,0,0)"/><rect x="17" y="15" width="1" height="1" fill="rgb(0,0,0)"/><rect x="18" y="15" width="10" height="1" fill="rgb(28,28,30)"/><rect x="28" y="15" width="1" height="1" fill="rgb(43,43,51)"/><rect x="29" y="15" width="1" height="1" fill="rgb(42,42,48)"/><rect x="30" y="15" width="2" height="1" fill="rgb(61,61,70)"/><rect x="32" y="15" width="2" height="1" fill="rgb(0,0,0)"/><rect x="18" y="16" width="1" height="1" fill="rgb(0,0,0)"/><rect x="19" y="16" width="10" height="1" fill="rgb(28,28,30)"/><rect x="29" y="16" width="1" height="1" fill="rgb(38,38,44)"/><rect x="30" y="16" width="1" height="1" fill="rgb(43,43,51)"/><rect x="31" y="16" width="2" height="1" fill="rgb(61,61,70)"/><rect x="33" y="16" width="2" height="1" fill="rgb(0,0,0)"/><rect x="18" y="17" width="1" height="1" fill="rgb(0,0,0)"/><rect x="19" y="17" width="1" height="1" fill="rgb(7,7,8)"/><rect x="20" y="17" width="3" height="1" fill="rgb(28,28,30)"/><rect x="23" y="17" width="2" height="1" fill="rgb(18,18,19)"/><rect x="25" y="17" width="6" height="1" fill="rgb(28,28,30)"/><rect x="31" y="17" width="1" height="1" fill="rgb(43,43,51)"/><rect x="32" y="17" width="2" height="1" fill="rgb(61,61,70)"/><rect x="34" y="17" width="1" height="1" fill="rgb(2,2,2)"/><rect x="35" y="17" width="1" height="1" fill="rgb(0,0,0)"/><rect x="19" y="18" width="1" height="1" fill="rgb(0,0,0)"/><rect x="20" y="18" width="2" height="1" fill="rgb(28,28,30)"/><rect x="22" y="18" width="3" height="1" fill="rgb(18,18,19)"/><rect x="25" y="18" width="1" height="1" fill="rgb(22,22,23)"/><rect x="26" y="18" width="6" height="1" fill="rgb(28,28,30)"/><rect x="32" y="18" width="1" height="1" fill="rgb(43,43,51)"/><rect x="33" y="18" width="2" height="1" fill="rgb(61,61,70)"/><rect x="35" y="18" width="2" height="1" fill="rgb(0,0,0)"/><rect x="19" y="19" width="2" height="1" fill="rgb(0,0,0)"/><rect x="21" y="19" width="12" height="1" fill="rgb(28,28,30)"/><rect x="33" y="19" width="1" height="1" fill="rgb(43,43,51)"/><rect x="34" y="19" width="2" height="1" fill="rgb(61,61,70)"/><rect x="36" y="19" width="2" height="1" fill="rgb(0,0,0)"/><rect x="20" y="20" width="1" height="1" fill="rgb(0,0,0)"/><rect x="21" y="20" width="8" height="1" fill="rgb(28,28,30)"/><rect x="29" y="20" width="1" height="1" fill="rgb(27,27,29)"/><rect x="30" y="20" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="20" width="2" height="1" fill="rgb(0,0,0)"/><rect x="33" y="20" width="1" height="1" fill="rgb(15,15,16)"/><rect x="34" y="20" width="1" height="1" fill="rgb(43,43,51)"/><rect x="35" y="20" width="2" height="1" fill="rgb(61,61,70)"/><rect x="37" y="20" width="2" height="1" fill="rgb(0,0,0)"/><rect x="20" y="21" width="2" height="1" fill="rgb(0,0,0)"/><rect x="22" y="21" width="4" height="1" fill="rgb(28,28,30)"/><rect x="26" y="21" width="4" height="1" fill="rgb(0,0,0)"/><rect x="30" y="21" width="3" height="1" fill="rgb(28,28,30)"/><rect x="33" y="21" width="3" height="1" fill="rgb(0,0,0)"/><rect x="36" y="21" width="1" height="1" fill="rgb(61,61,70)"/><rect x="37" y="21" width="1" height="1" fill="rgb(28,28,30)"/><rect x="38" y="21" width="1" height="1" fill="rgb(0,0,0)"/><rect x="21" y="22" width="1" height="1" fill="rgb(0,0,0)"/><rect x="22" y="22" width="1" height="1" fill="rgb(26,26,28)"/><rect x="23" y="22" width="3" height="1" fill="rgb(28,28,30)"/><rect x="26" y="22" width="1" height="1" fill="rgb(0,0,0)"/><rect x="27" y="22" width="1" height="1" fill="rgb(255,224,102)"/><rect x="28" y="22" width="1" height="1" fill="rgb(251,220,100)"/><rect x="29" y="22" width="1" height="1" fill="rgb(0,0,0)"/><rect x="30" y="22" width="2" height="1" fill="rgb(28,28,30)"/><rect x="32" y="22" width="1" height="1" fill="rgb(24,24,26)"/><rect x="33" y="22" width="2" height="1" fill="rgb(28,28,30)"/><rect x="35" y="22" width="1" height="1" fill="rgb(43,43,51)"/><rect x="36" y="22" width="1" height="1" fill="rgb(28,28,30)"/><rect x="37" y="22" width="1" height="1" fill="rgb(61,61,70)"/><rect x="38" y="22" width="1" height="1" fill="rgb(14,14,15)"/><rect x="39" y="22" width="1" height="1" fill="rgb(0,0,0)"/><rect x="22" y="23" width="1" height="1" fill="rgb(0,0,0)"/><rect x="23" y="23" width="2" height="1" fill="rgb(28,28,30)"/><rect x="25" y="23" width="1" height="1" fill="rgb(7,7,8)"/><rect x="26" y="23" width="1" height="1" fill="rgb(255,224,102)"/><rect x="27" y="23" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="23" width="1" height="1" fill="rgb(105,93,44)"/><rect x="29" y="23" width="1" height="1" fill="rgb(0,0,0)"/><rect x="30" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="23" width="1" height="1" fill="rgb(0,0,0)"/><rect x="32" y="23" width="1" height="1" fill="rgb(255,224,102)"/><rect x="33" y="23" width="1" height="1" fill="rgb(136,119,55)"/><rect x="34" y="23" width="1" height="1" fill="rgb(21,21,22)"/><rect x="35" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="36" y="23" width="1" height="1" fill="rgb(43,43,51)"/><rect x="37" y="23" width="2" height="1" fill="rgb(61,61,70)"/><rect x="39" y="23" width="1" height="1" fill="rgb(0,0,0)"/><rect x="22" y="24" width="1" height="1" fill="rgb(0,0,0)"/><rect x="23" y="24" width="1" height="1" fill="rgb(14,14,15)"/><rect x="24" y="24" width="1" height="1" fill="rgb(28,28,30)"/><rect x="25" y="24" width="1" height="1" fill="rgb(12,12,13)"/><rect x="26" y="24" width="1" height="1" fill="rgb(255,224,102)"/><rect x="27" y="24" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="24" width="1" height="1" fill="rgb(241,211,96)"/><rect x="29" y="24" width="2" height="1" fill="rgb(0,0,0)"/><rect x="31" y="24" width="1" height="1" fill="rgb(255,224,102)"/><rect x="32" y="24" width="1" height="1" fill="rgb(17,17,17)"/><rect x="33" y="24" width="1" height="1" fill="rgb(255,224,102)"/><rect x="34" y="24" width="1" height="1" fill="rgb(0,0,0)"/><rect x="35" y="24" width="2" height="1" fill="rgb(28,28,30)"/><rect x="37" y="24" width="1" height="1" fill="rgb(43,43,51)"/><rect x="38" y="24" width="1" height="1" fill="rgb(61,61,70)"/><rect x="39" y="24" width="1" height="1" fill="rgb(28,28,30)"/><rect x="40" y="24" width="1" height="1" fill="rgb(0,0,0)"/><rect x="23" y="25" width="1" height="1" fill="rgb(0,0,0)"/><rect x="24" y="25" width="2" height="1" fill="rgb(28,28,30)"/><rect x="26" y="25" width="1" height="1" fill="rgb(0,0,0)"/><rect x="27" y="25" width="1" height="1" fill="rgb(255,224,102)"/><rect x="28" y="25" width="1" height="1" fill="rgb(33,29,13)"/><rect x="29" y="25" width="1" height="1" fill="rgb(7,7,8)"/><rect x="30" y="25" width="1" height="1" fill="rgb(0,0,0)"/><rect x="31" y="25" width="1" height="1" fill="rgb(255,224,102)"/><rect x="32" y="25" width="1" height="1" fill="rgb(17,17,17)"/><rect x="33" y="25" width="1" height="1" fill="rgb(255,224,102)"/><rect x="34" y="25" width="1" height="1" fill="rgb(0,0,0)"/><rect x="35" y="25" width="2" height="1" fill="rgb(28,28,30)"/><rect x="37" y="25" width="1" height="1" fill="rgb(43,43,51)"/><rect x="38" y="25" width="2" height="1" fill="rgb(61,61,70)"/><rect x="40" y="25" width="2" height="1" fill="rgb(0,0,0)"/><rect x="23" y="26" width="2" height="1" fill="rgb(0,0,0)"/><rect x="25" y="26" width="6" height="1" fill="rgb(28,28,30)"/><rect x="31" y="26" width="1" height="1" fill="rgb(0,0,0)"/><rect x="32" y="26" width="1" height="1" fill="rgb(255,224,102)"/><rect x="33" y="26" width="1" height="1" fill="rgb(0,0,0)"/><rect x="34" y="26" width="3" height="1" fill="rgb(28,28,30)"/><rect x="37" y="26" width="1" height="1" fill="rgb(26,26,28)"/><rect x="38" y="26" width="1" height="1" fill="rgb(22,22,26)"/><rect x="39" y="26" width="1" height="1" fill="rgb(61,61,70)"/><rect x="40" y="26" width="1" height="1" fill="rgb(28,28,30)"/><rect x="41" y="26" width="1" height="1" fill="rgb(0,0,0)"/><rect x="24" y="27" width="1" height="1" fill="rgb(0,0,0)"/><rect x="25" y="27" width="13" height="1" fill="rgb(28,28,30)"/><rect x="38" y="27" width="1" height="1" fill="rgb(22,22,26)"/><rect x="39" y="27" width="1" height="1" fill="rgb(61,61,70)"/><rect x="40" y="27" width="1" height="1" fill="rgb(53,53,60)"/><rect x="41" y="27" width="1" height="1" fill="rgb(0,0,0)"/><rect x="25" y="28" width="1" height="1" fill="rgb(0,0,0)"/><rect x="26" y="28" width="1" height="1" fill="rgb(34,20,39)"/><rect x="27" y="28" width="7" height="1" fill="rgb(43,11,51)"/><rect x="34" y="28" width="4" height="1" fill="rgb(28,28,30)"/><rect x="38" y="28" width="1" height="1" fill="rgb(41,41,47)"/><rect x="39" y="28" width="1" height="1" fill="rgb(28,28,30)"/><rect x="40" y="28" width="1" height="1" fill="rgb(61,61,70)"/><rect x="41" y="28" width="1" height="1" fill="rgb(4,3,4)"/><rect x="42" y="28" width="1" height="1" fill="rgb(0,0,0)"/><rect x="25" y="29" width="1" height="1" fill="rgb(45,11,54)"/><rect x="26" y="29" width="3" height="1" fill="rgb(74,18,89)"/><rect x="29" y="29" width="1" height="1" fill="rgb(146,111,145)"/><rect x="30" y="29" width="4" height="1" fill="rgb(74,18,89)"/><rect x="34" y="29" width="2" height="1" fill="rgb(43,11,51)"/><rect x="36" y="29" width="3" height="1" fill="rgb(28,28,30)"/><rect x="39" y="29" width="1" height="1" fill="rgb(43,43,51)"/><rect x="40" y="29" width="1" height="1" fill="rgb(61,61,70)"/><rect x="41" y="29" width="1" height="1" fill="rgb(28,28,30)"/><rect x="42" y="29" width="1" height="1" fill="rgb(0,0,0)"/><rect x="25" y="30" width="1" height="1" fill="rgb(43,11,51)"/><rect x="26" y="30" width="1" height="1" fill="rgb(248,244,227)"/><rect x="27" y="30" width="1" height="1" fill="rgb(74,18,89)"/><rect x="28" y="30" width="1" height="1" fill="rgb(248,244,227)"/><rect x="29" y="30" width="1" height="1" fill="rgb(247,243,226)"/><rect x="30" y="30" width="1" height="1" fill="rgb(74,18,89)"/><rect x="31" y="30" width="1" height="1" fill="rgb(248,244,227)"/><rect x="32" y="30" width="1" height="1" fill="rgb(231,223,213)"/><rect x="33" y="30" width="1" height="1" fill="rgb(74,18,89)"/><rect x="34" y="30" width="1" height="1" fill="rgb(248,244,227)"/><rect x="35" y="30" width="4" height="1" fill="rgb(28,28,30)"/><rect x="39" y="30" width="1" height="1" fill="rgb(43,43,51)"/><rect x="40" y="30" width="1" height="1" fill="rgb(61,61,70)"/><rect x="41" y="30" width="1" height="1" fill="rgb(53,53,60)"/><rect x="42" y="30" width="1" height="1" fill="rgb(0,0,0)"/><rect x="26" y="31" width="1" height="1" fill="rgb(43,11,51)"/><rect x="27" y="31" width="1" height="1" fill="rgb(248,244,227)"/><rect x="28" y="31" width="2" height="1" fill="rgb(74,18,89)"/><rect x="30" y="31" width="1" height="1" fill="rgb(248,244,227)"/><rect x="31" y="31" width="1" height="1" fill="rgb(74,18,89)"/><rect x="32" y="31" width="1" height="1" fill="rgb(69,16,82)"/><rect x="33" y="31" width="1" height="1" fill="rgb(231,223,213)"/><rect x="34" y="31" width="5" height="1" fill="rgb(28,28,30)"/><rect x="39" y="31" width="1" height="1" fill="rgb(43,43,51)"/><rect x="40" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="41" y="31" width="1" height="1" fill="rgb(61,61,70)"/><rect x="42" y="31" width="2" height="1" fill="rgb(0,0,0)"/><rect x="28" y="32" width="4" height="1" fill="rgb(43,11,51)"/><rect x="32" y="32" width="1" height="1" fill="rgb(34,20,39)"/><rect x="33" y="32" width="3" height="1" fill="rgb(18,18,19)"/><rect x="36" y="32" width="4" height="1" fill="rgb(28,28,30)"/><rect x="40" y="32" width="1" height="1" fill="rgb(35,35,39)"/><rect x="41" y="32" width="1" height="1" fill="rgb(61,61,70)"/><rect x="42" y="32" width="1" height="1" fill="rgb(28,28,30)"/><rect x="43" y="32" width="1" height="1" fill="rgb(0,0,0)"/><rect x="29" y="33" width="1" height="1" fill="rgb(0,0,0)"/><rect x="30" y="33" width="1" height="1" fill="rgb(12,12,13)"/><rect x="31" y="33" width="1" height="1" fill="rgb(28,28,30)"/><rect x="32" y="33" width="5" height="1" fill="rgb(18,18,19)"/><rect x="37" y="33" width="3" height="1" fill="rgb(28,28,30)"/><rect x="40" y="33" width="1" height="1" fill="rgb(43,43,51)"/><rect x="41" y="33" width="1" height="1" fill="rgb(61,61,70)"/><rect x="42" y="33" width="1" height="1" fill="rgb(28,28,30)"/><rect x="43" y="33" width="1" height="1" fill="rgb(0,0,0)"/><rect x="30" y="34" width="2" height="1" fill="rgb(0,0,0)"/><rect x="32" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="33" y="34" width="3" height="1" fill="rgb(18,18,19)"/><rect x="36" y="34" width="5" height="1" fill="rgb(28,28,30)"/><rect x="41" y="34" width="1" height="1" fill="rgb(61,61,70)"/><rect x="42" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="43" y="34" width="1" height="1" fill="rgb(0,0,0)"/><rect x="31" y="35" width="2" height="1" fill="rgb(0,0,0)"/><rect x="33" y="35" width="8" height="1" fill="rgb(28,28,30)"/><rect x="41" y="35" width="1" height="1" fill="rgb(61,61,70)"/><rect x="42" y="35" width="1" height="1" fill="rgb(57,57,65)"/><rect x="43" y="35" width="1" height="1" fill="rgb(0,0,0)"/><rect x="32" y="36" width="2" height="1" fill="rgb(0,0,0)"/><rect x="34" y="36" width="1" height="1" fill="rgb(22,22,23)"/><rect x="35" y="36" width="6" height="1" fill="rgb(28,28,30)"/><rect x="41" y="36" width="1" height="1" fill="rgb(42,42,48)"/><rect x="42" y="36" width="1" height="1" fill="rgb(61,61,70)"/><rect x="43" y="36" width="2" height="1" fill="rgb(0,0,0)"/><rect x="34" y="37" width="2" height="1" fill="rgb(0,0,0)"/><rect x="36" y="37" width="6" height="1" fill="rgb(28,28,30)"/><rect x="42" y="37" width="1" height="1" fill="rgb(61,61,70)"/><rect x="43" y="37" width="2" height="1" fill="rgb(0,0,0)"/><rect x="35" y="38" width="3" height="1" fill="rgb(0,0,0)"/><rect x="38" y="38" width="5" height="1" fill="rgb(28,28,30)"/><rect x="43" y="38" width="1" height="1" fill="rgb(17,17,17)"/><rect x="44" y="38" width="1" height="1" fill="rgb(0,0,0)"/><rect x="38" y="39" width="3" height="1" fill="rgb(0,0,0)"/><rect x="41" y="39" width="2" height="1" fill="rgb(28,28,30)"/><rect x="43" y="39" width="1" height="1" fill="rgb(20,20,21)"/><rect x="44" y="39" width="1" height="1" fill="rgb(0,0,0)"/><rect x="40" y="40" width="4" height="1" fill="rgb(0,0,0)"/></svg>`,

  incapie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="21" y="7" width="6" height="1" fill="rgb(43,43,43)"/><rect x="19" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="21" y="8" width="1" height="1" fill="rgb(203,127,41)"/><rect x="22" y="8" width="4" height="1" fill="rgb(240,147,43)"/><rect x="26" y="8" width="1" height="1" fill="rgb(116,81,43)"/><rect x="27" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="9" width="2" height="1" fill="rgb(43,43,43)"/><rect x="20" y="9" width="8" height="1" fill="rgb(240,147,43)"/><rect x="28" y="9" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="10" width="1" height="1" fill="rgb(41,41,41)"/><rect x="18" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="10" width="3" height="1" fill="rgb(240,147,43)"/><rect x="22" y="10" width="1" height="1" fill="rgb(198,71,42)"/><rect x="23" y="10" width="2" height="1" fill="rgb(192,57,43)"/><rect x="25" y="10" width="1" height="1" fill="rgb(203,77,43)"/><rect x="26" y="10" width="3" height="1" fill="rgb(240,147,43)"/><rect x="29" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="11" width="11" height="1" fill="rgb(192,57,43)"/><rect x="29" y="11" width="1" height="1" fill="rgb(193,59,44)"/><rect x="30" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="12" width="1" height="1" fill="rgb(52,43,43)"/><rect x="19" y="12" width="3" height="1" fill="rgb(17,17,17)"/><rect x="22" y="12" width="1" height="1" fill="rgb(68,29,25)"/><rect x="23" y="12" width="2" height="1" fill="rgb(192,57,43)"/><rect x="25" y="12" width="1" height="1" fill="rgb(25,20,18)"/><rect x="26" y="12" width="3" height="1" fill="rgb(17,17,17)"/><rect x="29" y="12" width="2" height="1" fill="rgb(192,57,43)"/><rect x="16" y="13" width="2" height="1" fill="rgb(192,57,43)"/><rect x="18" y="13" width="1" height="1" fill="rgb(113,49,43)"/><rect x="19" y="13" width="1" height="1" fill="rgb(192,57,43)"/><rect x="20" y="13" width="1" height="1" fill="rgb(212,94,43)"/><rect x="21" y="13" width="1" height="1" fill="rgb(17,17,17)"/><rect x="22" y="13" width="1" height="1" fill="rgb(25,20,18)"/><rect x="23" y="13" width="1" height="1" fill="rgb(240,147,43)"/><rect x="24" y="13" width="1" height="1" fill="rgb(157,98,33)"/><rect x="25" y="13" width="1" height="1" fill="rgb(60,42,22)"/><rect x="26" y="13" width="1" height="1" fill="rgb(17,17,17)"/><rect x="27" y="13" width="1" height="1" fill="rgb(203,77,43)"/><rect x="28" y="13" width="1" height="1" fill="rgb(192,57,43)"/><rect x="29" y="13" width="2" height="1" fill="rgb(43,43,43)"/><rect x="31" y="13" width="1" height="1" fill="rgb(41,41,41)"/><rect x="16" y="14" width="1" height="1" fill="rgb(56,44,43)"/><rect x="17" y="14" width="1" height="1" fill="rgb(192,57,43)"/><rect x="18" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="14" width="1" height="1" fill="rgb(240,147,43)"/><rect x="20" y="14" width="2" height="1" fill="rgb(17,17,17)"/><rect x="22" y="14" width="1" height="1" fill="rgb(150,150,150)"/><rect x="23" y="14" width="2" height="1" fill="rgb(240,147,43)"/><rect x="25" y="14" width="1" height="1" fill="rgb(17,17,17)"/><rect x="26" y="14" width="1" height="1" fill="rgb(100,100,100)"/><rect x="27" y="14" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="14" width="1" height="1" fill="rgb(240,147,43)"/><rect x="29" y="14" width="2" height="1" fill="rgb(192,57,43)"/><rect x="31" y="14" width="1" height="1" fill="rgb(79,46,43)"/><rect x="16" y="15" width="1" height="1" fill="rgb(40,40,40)"/><rect x="17" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="15" width="2" height="1" fill="rgb(240,147,43)"/><rect x="20" y="15" width="3" height="1" fill="rgb(17,17,17)"/><rect x="23" y="15" width="2" height="1" fill="rgb(240,147,43)"/><rect x="25" y="15" width="3" height="1" fill="rgb(17,17,17)"/><rect x="28" y="15" width="1" height="1" fill="rgb(240,147,43)"/><rect x="29" y="15" width="1" height="1" fill="rgb(64,45,43)"/><rect x="30" y="15" width="1" height="1" fill="rgb(192,57,43)"/><rect x="31" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="16" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="17" width="1" height="1" fill="rgb(233,143,42)"/><rect x="19" y="17" width="10" height="1" fill="rgb(240,147,43)"/><rect x="29" y="17" width="1" height="1" fill="rgb(69,56,43)"/><rect x="30" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="18" width="2" height="1" fill="rgb(240,147,43)"/><rect x="21" y="18" width="1" height="1" fill="rgb(211,131,41)"/><rect x="22" y="18" width="4" height="1" fill="rgb(240,147,43)"/><rect x="26" y="18" width="1" height="1" fill="rgb(80,53,24)"/><rect x="27" y="18" width="2" height="1" fill="rgb(240,147,43)"/><rect x="29" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="19" width="1" height="1" fill="rgb(41,41,41)"/><rect x="19" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="20" y="19" width="1" height="1" fill="rgb(240,147,43)"/><rect x="21" y="19" width="6" height="1" fill="rgb(17,17,17)"/><rect x="27" y="19" width="1" height="1" fill="rgb(240,147,43)"/><rect x="28" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="20" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="22" y="20" width="1" height="1" fill="rgb(174,111,41)"/><rect x="23" y="20" width="2" height="1" fill="rgb(240,147,43)"/><rect x="25" y="20" width="1" height="1" fill="rgb(142,95,43)"/><rect x="26" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="20" y="21" width="1" height="1" fill="rgb(178,114,43)"/><rect x="21" y="21" width="1" height="1" fill="rgb(160,105,43)"/><rect x="22" y="21" width="4" height="1" fill="rgb(43,43,43)"/><rect x="26" y="21" width="1" height="1" fill="rgb(229,141,43)"/><rect x="27" y="21" width="1" height="1" fill="rgb(88,67,43)"/><rect x="28" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="22" width="7" height="1" fill="rgb(43,43,43)"/><rect x="19" y="22" width="10" height="1" fill="rgb(240,147,43)"/><rect x="29" y="22" width="7" height="1" fill="rgb(43,43,43)"/><rect x="11" y="23" width="3" height="1" fill="rgb(43,43,43)"/><rect x="14" y="23" width="1" height="1" fill="rgb(101,73,43)"/><rect x="15" y="23" width="3" height="1" fill="rgb(43,43,43)"/><rect x="18" y="23" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="23" width="2" height="1" fill="rgb(43,43,43)"/><rect x="32" y="23" width="1" height="1" fill="rgb(64,54,43)"/><rect x="33" y="23" width="1" height="1" fill="rgb(50,47,43)"/><rect x="34" y="23" width="3" height="1" fill="rgb(43,43,43)"/><rect x="10" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="24" width="1" height="1" fill="rgb(207,129,42)"/><rect x="12" y="24" width="4" height="1" fill="rgb(240,147,43)"/><rect x="16" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="24" width="1" height="1" fill="rgb(44,43,43)"/><rect x="18" y="24" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="24" width="2" height="1" fill="rgb(43,43,43)"/><rect x="32" y="24" width="4" height="1" fill="rgb(240,147,43)"/><rect x="36" y="24" width="1" height="1" fill="rgb(48,44,43)"/><rect x="37" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="25" width="6" height="1" fill="rgb(240,147,43)"/><rect x="17" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="25" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="25" width="6" height="1" fill="rgb(240,147,43)"/><rect x="37" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="26" width="5" height="1" fill="rgb(240,147,43)"/><rect x="16" y="26" width="1" height="1" fill="rgb(203,127,41)"/><rect x="17" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="26" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="26" width="6" height="1" fill="rgb(240,147,43)"/><rect x="37" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="27" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="27" width="4" height="1" fill="rgb(240,147,43)"/><rect x="16" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="27" width="1" height="1" fill="rgb(207,129,42)"/><rect x="18" y="27" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="27" width="1" height="1" fill="rgb(44,43,43)"/><rect x="31" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="27" width="4" height="1" fill="rgb(240,147,43)"/><rect x="36" y="27" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="28" width="1" height="1" fill="rgb(240,147,43)"/><rect x="14" y="28" width="1" height="1" fill="rgb(203,127,41)"/><rect x="15" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="28" width="14" height="1" fill="rgb(240,147,43)"/><rect x="31" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="33" y="28" width="1" height="1" fill="rgb(239,146,43)"/><rect x="34" y="28" width="1" height="1" fill="rgb(240,147,43)"/><rect x="35" y="28" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="29" width="1" height="1" fill="rgb(41,41,41)"/><rect x="13" y="29" width="4" height="1" fill="rgb(43,43,43)"/><rect x="17" y="29" width="14" height="1" fill="rgb(240,147,43)"/><rect x="31" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="29" width="1" height="1" fill="rgb(40,40,40)"/><rect x="33" y="29" width="2" height="1" fill="rgb(43,43,43)"/><rect x="35" y="29" width="1" height="1" fill="rgb(40,40,40)"/><rect x="16" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="30" width="14" height="1" fill="rgb(240,147,43)"/><rect x="31" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="31" width="1" height="1" fill="rgb(129,88,43)"/><rect x="18" y="31" width="12" height="1" fill="rgb(240,147,43)"/><rect x="30" y="31" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="32" width="1" height="1" fill="rgb(166,54,43)"/><rect x="19" y="32" width="10" height="1" fill="rgb(172,55,43)"/><rect x="29" y="32" width="1" height="1" fill="rgb(149,53,43)"/><rect x="30" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="33" width="1" height="1" fill="rgb(192,57,43)"/><rect x="19" y="33" width="1" height="1" fill="rgb(248,211,138)"/><rect x="20" y="33" width="7" height="1" fill="rgb(192,57,43)"/><rect x="27" y="33" width="1" height="1" fill="rgb(218,129,87)"/><rect x="28" y="33" width="1" height="1" fill="rgb(248,211,138)"/><rect x="29" y="33" width="1" height="1" fill="rgb(192,57,43)"/><rect x="30" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="34" width="14" height="1" fill="rgb(43,43,43)"/><rect x="12" y="35" width="4" height="1" fill="rgb(43,43,43)"/><rect x="16" y="35" width="1" height="1" fill="rgb(41,41,41)"/><rect x="21" y="35" width="6" height="1" fill="rgb(43,43,43)"/><rect x="31" y="35" width="5" height="1" fill="rgb(43,43,43)"/><rect x="7" y="36" width="1" height="1" fill="rgb(41,41,41)"/><rect x="8" y="36" width="5" height="1" fill="rgb(43,43,43)"/><rect x="13" y="36" width="1" height="1" fill="rgb(52,43,43)"/><rect x="14" y="36" width="1" height="1" fill="rgb(69,45,43)"/><rect x="15" y="36" width="6" height="1" fill="rgb(43,43,43)"/><rect x="27" y="36" width="6" height="1" fill="rgb(43,43,43)"/><rect x="33" y="36" width="1" height="1" fill="rgb(72,45,43)"/><rect x="34" y="36" width="6" height="1" fill="rgb(43,43,43)"/><rect x="40" y="36" width="1" height="1" fill="rgb(41,41,41)"/><rect x="5" y="37" width="3" height="1" fill="rgb(43,43,43)"/><rect x="8" y="37" width="5" height="1" fill="rgb(192,57,43)"/><rect x="13" y="37" width="1" height="1" fill="rgb(248,244,227)"/><rect x="14" y="37" width="6" height="1" fill="rgb(192,57,43)"/><rect x="20" y="37" width="1" height="1" fill="rgb(158,54,43)"/><rect x="21" y="37" width="2" height="1" fill="rgb(43,43,43)"/><rect x="24" y="37" width="1" height="1" fill="rgb(42,42,42)"/><rect x="25" y="37" width="2" height="1" fill="rgb(43,43,43)"/><rect x="27" y="37" width="1" height="1" fill="rgb(191,56,42)"/><rect x="28" y="37" width="3" height="1" fill="rgb(192,57,43)"/><rect x="31" y="37" width="1" height="1" fill="rgb(248,244,227)"/><rect x="32" y="37" width="8" height="1" fill="rgb(192,57,43)"/><rect x="40" y="37" width="2" height="1" fill="rgb(43,43,43)"/><rect x="42" y="37" width="1" height="1" fill="rgb(41,41,41)"/><rect x="4" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="6" y="38" width="4" height="1" fill="rgb(192,57,43)"/><rect x="10" y="38" width="3" height="1" fill="rgb(248,244,227)"/><rect x="13" y="38" width="10" height="1" fill="rgb(192,57,43)"/><rect x="23" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="38" width="3" height="1" fill="rgb(192,57,43)"/><rect x="28" y="38" width="1" height="1" fill="rgb(236,202,186)"/><rect x="29" y="38" width="2" height="1" fill="rgb(248,244,227)"/><rect x="31" y="38" width="11" height="1" fill="rgb(192,57,43)"/><rect x="42" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="3" y="39" width="2" height="1" fill="rgb(43,43,43)"/><rect x="5" y="39" width="2" height="1" fill="rgb(192,57,43)"/><rect x="7" y="39" width="1" height="1" fill="rgb(243,226,209)"/><rect x="8" y="39" width="2" height="1" fill="rgb(248,244,227)"/><rect x="10" y="39" width="4" height="1" fill="rgb(192,57,43)"/><rect x="14" y="39" width="3" height="1" fill="rgb(248,244,227)"/><rect x="17" y="39" width="5" height="1" fill="rgb(192,57,43)"/><rect x="22" y="39" width="2" height="1" fill="rgb(43,43,43)"/><rect x="24" y="39" width="1" height="1" fill="rgb(192,57,43)"/><rect x="25" y="39" width="1" height="1" fill="rgb(205,100,86)"/><rect x="26" y="39" width="2" height="1" fill="rgb(248,244,227)"/><rect x="28" y="39" width="1" height="1" fill="rgb(212,120,105)"/><rect x="29" y="39" width="3" height="1" fill="rgb(192,57,43)"/><rect x="32" y="39" width="1" height="1" fill="rgb(246,238,221)"/><rect x="33" y="39" width="2" height="1" fill="rgb(248,244,227)"/><rect x="35" y="39" width="8" height="1" fill="rgb(192,57,43)"/><rect x="43" y="39" width="2" height="1" fill="rgb(43,43,43)"/><rect x="3" y="40" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="40" width="2" height="1" fill="rgb(192,57,43)"/><rect x="6" y="40" width="1" height="1" fill="rgb(248,244,227)"/><rect x="7" y="40" width="1" height="1" fill="rgb(205,100,86)"/><rect x="8" y="40" width="3" height="1" fill="rgb(192,57,43)"/><rect x="11" y="40" width="3" height="1" fill="rgb(248,244,227)"/><rect x="14" y="40" width="8" height="1" fill="rgb(192,57,43)"/><rect x="22" y="40" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="40" width="1" height="1" fill="rgb(192,57,43)"/><rect x="24" y="40" width="1" height="1" fill="rgb(226,168,153)"/><rect x="25" y="40" width="1" height="1" fill="rgb(243,226,209)"/><rect x="26" y="40" width="3" height="1" fill="rgb(192,57,43)"/><rect x="29" y="40" width="3" height="1" fill="rgb(248,244,227)"/><rect x="32" y="40" width="1" height="1" fill="rgb(196,67,52)"/><rect x="33" y="40" width="11" height="1" fill="rgb(192,57,43)"/><rect x="44" y="40" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="41" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="41" width="5" height="1" fill="rgb(192,57,43)"/><rect x="9" y="41" width="2" height="1" fill="rgb(248,244,227)"/><rect x="11" y="41" width="11" height="1" fill="rgb(192,57,43)"/><rect x="22" y="41" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="41" width="4" height="1" fill="rgb(192,57,43)"/><rect x="27" y="41" width="2" height="1" fill="rgb(248,244,227)"/><rect x="29" y="41" width="15" height="1" fill="rgb(192,57,43)"/><rect x="44" y="41" width="1" height="1" fill="rgb(43,43,43)"/><rect x="3" y="42" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="42" width="18" height="1" fill="rgb(192,57,43)"/><rect x="22" y="42" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="42" width="1" height="1" fill="rgb(89,47,43)"/><rect x="24" y="42" width="19" height="1" fill="rgb(192,57,43)"/><rect x="43" y="42" width="1" height="1" fill="rgb(169,54,42)"/><rect x="44" y="42" width="1" height="1" fill="rgb(43,43,43)"/><rect x="4" y="43" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="43" width="18" height="1" fill="rgb(192,57,43)"/><rect x="23" y="43" width="1" height="1" fill="rgb(43,43,43)"/><rect x="24" y="43" width="1" height="1" fill="rgb(127,51,43)"/><rect x="25" y="43" width="17" height="1" fill="rgb(192,57,43)"/><rect x="42" y="43" width="1" height="1" fill="rgb(178,55,43)"/><rect x="43" y="43" width="1" height="1" fill="rgb(43,43,43)"/><rect x="5" y="44" width="2" height="1" fill="rgb(43,43,43)"/><rect x="7" y="44" width="14" height="1" fill="rgb(192,57,43)"/><rect x="21" y="44" width="1" height="1" fill="rgb(191,56,42)"/><rect x="22" y="44" width="4" height="1" fill="rgb(43,43,43)"/><rect x="26" y="44" width="15" height="1" fill="rgb(192,57,43)"/><rect x="41" y="44" width="2" height="1" fill="rgb(43,43,43)"/><rect x="6" y="45" width="4" height="1" fill="rgb(43,43,43)"/><rect x="10" y="45" width="1" height="1" fill="rgb(183,56,43)"/><rect x="11" y="45" width="7" height="1" fill="rgb(192,57,43)"/><rect x="18" y="45" width="1" height="1" fill="rgb(113,49,43)"/><rect x="19" y="45" width="3" height="1" fill="rgb(43,43,43)"/><rect x="25" y="45" width="1" height="1" fill="rgb(41,41,41)"/><rect x="26" y="45" width="3" height="1" fill="rgb(43,43,43)"/><rect x="29" y="45" width="1" height="1" fill="rgb(142,52,43)"/><rect x="30" y="45" width="7" height="1" fill="rgb(192,57,43)"/><rect x="37" y="45" width="1" height="1" fill="rgb(155,53,43)"/><rect x="38" y="45" width="3" height="1" fill="rgb(43,43,43)"/><rect x="41" y="45" width="1" height="1" fill="rgb(41,41,41)"/><rect x="9" y="46" width="10" height="1" fill="rgb(43,43,43)"/><rect x="28" y="46" width="1" height="1" fill="rgb(40,40,40)"/><rect x="29" y="46" width="9" height="1" fill="rgb(43,43,43)"/><rect x="38" y="46" width="1" height="1" fill="rgb(41,41,41)"/></svg>`,

  jellyfit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="20" y="6" width="8" height="1" fill="rgb(43,43,43)"/><rect x="18" y="7" width="1" height="1" fill="rgb(40,40,40)"/><rect x="19" y="7" width="2" height="1" fill="rgb(43,43,43)"/><rect x="21" y="7" width="6" height="1" fill="rgb(238,243,248)"/><rect x="27" y="7" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="8" width="1" height="1" fill="rgb(41,41,41)"/><rect x="18" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="8" width="10" height="1" fill="rgb(238,243,248)"/><rect x="29" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="9" width="12" height="1" fill="rgb(238,243,248)"/><rect x="30" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="10" width="1" height="1" fill="rgb(232,237,242)"/><rect x="18" y="10" width="12" height="1" fill="rgb(238,243,248)"/><rect x="30" y="10" width="1" height="1" fill="rgb(68,68,69)"/><rect x="31" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="11" width="14" height="1" fill="rgb(238,243,248)"/><rect x="31" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="12" width="4" height="1" fill="rgb(43,43,43)"/><rect x="17" y="12" width="14" height="1" fill="rgb(238,243,248)"/><rect x="31" y="12" width="4" height="1" fill="rgb(43,43,43)"/><rect x="10" y="13" width="3" height="1" fill="rgb(43,43,43)"/><rect x="13" y="13" width="1" height="1" fill="rgb(53,54,55)"/><rect x="14" y="13" width="1" height="1" fill="rgb(135,135,136)"/><rect x="15" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="13" width="15" height="1" fill="rgb(238,243,248)"/><rect x="31" y="13" width="1" height="1" fill="rgb(63,64,64)"/><rect x="32" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="13" width="1" height="1" fill="rgb(143,144,143)"/><rect x="34" y="13" width="4" height="1" fill="rgb(43,43,43)"/><rect x="9" y="14" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="14" width="4" height="1" fill="rgb(238,243,248)"/><rect x="15" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="14" width="15" height="1" fill="rgb(238,243,248)"/><rect x="31" y="14" width="1" height="1" fill="rgb(130,133,135)"/><rect x="32" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="14" width="4" height="1" fill="rgb(238,243,248)"/><rect x="37" y="14" width="2" height="1" fill="rgb(43,43,43)"/><rect x="8" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="15" width="1" height="1" fill="rgb(44,44,44)"/><rect x="10" y="15" width="5" height="1" fill="rgb(238,243,248)"/><rect x="15" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="15" width="1" height="1" fill="rgb(195,199,203)"/><rect x="17" y="15" width="1" height="1" fill="rgb(17,17,17)"/><rect x="18" y="15" width="1" height="1" fill="rgb(50,51,51)"/><rect x="19" y="15" width="10" height="1" fill="rgb(238,243,248)"/><rect x="29" y="15" width="2" height="1" fill="rgb(17,17,17)"/><rect x="31" y="15" width="2" height="1" fill="rgb(43,43,43)"/><rect x="33" y="15" width="5" height="1" fill="rgb(238,243,248)"/><rect x="38" y="15" width="2" height="1" fill="rgb(43,43,43)"/><rect x="7" y="16" width="1" height="1" fill="rgb(41,41,41)"/><rect x="8" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="16" width="6" height="1" fill="rgb(238,243,248)"/><rect x="15" y="16" width="1" height="1" fill="rgb(57,58,58)"/><rect x="16" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="16" width="1" height="1" fill="rgb(238,243,248)"/><rect x="18" y="16" width="1" height="1" fill="rgb(32,32,32)"/><rect x="19" y="16" width="2" height="1" fill="rgb(17,17,17)"/><rect x="21" y="16" width="1" height="1" fill="rgb(82,83,85)"/><rect x="22" y="16" width="4" height="1" fill="rgb(238,243,248)"/><rect x="26" y="16" width="3" height="1" fill="rgb(17,17,17)"/><rect x="29" y="16" width="1" height="1" fill="rgb(92,93,95)"/><rect x="30" y="16" width="1" height="1" fill="rgb(238,243,248)"/><rect x="31" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="16" width="1" height="1" fill="rgb(237,242,247)"/><rect x="33" y="16" width="6" height="1" fill="rgb(238,243,248)"/><rect x="39" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="17" width="8" height="1" fill="rgb(238,243,248)"/><rect x="16" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="17" width="2" height="1" fill="rgb(238,243,248)"/><rect x="19" y="17" width="2" height="1" fill="rgb(17,17,17)"/><rect x="21" y="17" width="1" height="1" fill="rgb(255,255,255)"/><rect x="22" y="17" width="4" height="1" fill="rgb(238,243,248)"/><rect x="26" y="17" width="1" height="1" fill="rgb(17,17,17)"/><rect x="27" y="17" width="1" height="1" fill="rgb(255,255,255)"/><rect x="28" y="17" width="1" height="1" fill="rgb(17,17,17)"/><rect x="29" y="17" width="2" height="1" fill="rgb(238,243,248)"/><rect x="31" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="32" y="17" width="8" height="1" fill="rgb(238,243,248)"/><rect x="40" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="18" width="8" height="1" fill="rgb(238,243,248)"/><rect x="16" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="18" width="1" height="1" fill="rgb(238,243,248)"/><rect x="19" y="18" width="3" height="1" fill="rgb(17,17,17)"/><rect x="22" y="18" width="4" height="1" fill="rgb(238,243,248)"/><rect x="26" y="18" width="3" height="1" fill="rgb(17,17,17)"/><rect x="29" y="18" width="1" height="1" fill="rgb(238,243,248)"/><rect x="30" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="32" y="18" width="8" height="1" fill="rgb(238,243,248)"/><rect x="40" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="19" width="9" height="1" fill="rgb(238,243,248)"/><rect x="17" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="19" width="1" height="1" fill="rgb(228,232,236)"/><rect x="19" y="19" width="1" height="1" fill="rgb(238,243,248)"/><rect x="20" y="19" width="1" height="1" fill="rgb(17,17,17)"/><rect x="21" y="19" width="1" height="1" fill="rgb(237,242,247)"/><rect x="22" y="19" width="4" height="1" fill="rgb(238,243,248)"/><rect x="26" y="19" width="1" height="1" fill="rgb(156,159,162)"/><rect x="27" y="19" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="19" width="1" height="1" fill="rgb(238,243,248)"/><rect x="29" y="19" width="1" height="1" fill="rgb(82,83,85)"/><rect x="30" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="31" y="19" width="9" height="1" fill="rgb(238,243,248)"/><rect x="40" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="8" y="20" width="10" height="1" fill="rgb(238,243,248)"/><rect x="18" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="19" y="20" width="1" height="1" fill="rgb(76,77,79)"/><rect x="20" y="20" width="8" height="1" fill="rgb(238,243,248)"/><rect x="28" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="30" y="20" width="10" height="1" fill="rgb(238,243,248)"/><rect x="40" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="7" y="21" width="34" height="1" fill="rgb(43,43,43)"/><rect x="7" y="22" width="19" height="1" fill="rgb(43,43,43)"/><rect x="26" y="22" width="1" height="1" fill="rgb(41,41,41)"/><rect x="27" y="22" width="14" height="1" fill="rgb(43,43,43)"/><rect x="7" y="23" width="2" height="1" fill="rgb(43,43,43)"/><rect x="9" y="23" width="12" height="1" fill="rgb(238,243,248)"/><rect x="21" y="23" width="1" height="1" fill="rgb(17,17,17)"/><rect x="22" y="23" width="1" height="1" fill="rgb(50,51,51)"/><rect x="23" y="23" width="2" height="1" fill="rgb(238,243,248)"/><rect x="25" y="23" width="2" height="1" fill="rgb(17,17,17)"/><rect x="27" y="23" width="12" height="1" fill="rgb(238,243,248)"/><rect x="39" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="40" y="23" width="1" height="1" fill="rgb(41,41,41)"/><rect x="8" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="24" width="1" height="1" fill="rgb(144,147,149)"/><rect x="10" y="24" width="1" height="1" fill="rgb(238,243,248)"/><rect x="11" y="24" width="1" height="1" fill="rgb(226,234,243)"/><rect x="12" y="24" width="1" height="1" fill="rgb(209,222,236)"/><rect x="13" y="24" width="1" height="1" fill="rgb(236,241,247)"/><rect x="14" y="24" width="8" height="1" fill="rgb(238,243,248)"/><rect x="22" y="24" width="3" height="1" fill="rgb(17,17,17)"/><rect x="25" y="24" width="1" height="1" fill="rgb(18,18,18)"/><rect x="26" y="24" width="8" height="1" fill="rgb(238,243,248)"/><rect x="34" y="24" width="1" height="1" fill="rgb(226,234,243)"/><rect x="35" y="24" width="1" height="1" fill="rgb(209,222,236)"/><rect x="36" y="24" width="1" height="1" fill="rgb(233,239,245)"/><rect x="37" y="24" width="1" height="1" fill="rgb(238,243,248)"/><rect x="38" y="24" width="2" height="1" fill="rgb(43,43,43)"/><rect x="9" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="10" y="25" width="5" height="1" fill="rgb(209,222,236)"/><rect x="15" y="25" width="18" height="1" fill="rgb(238,243,248)"/><rect x="33" y="25" width="5" height="1" fill="rgb(209,222,236)"/><rect x="38" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="9" y="26" width="1" height="1" fill="rgb(170,182,195)"/><rect x="10" y="26" width="1" height="1" fill="rgb(209,221,235)"/><rect x="11" y="26" width="5" height="1" fill="rgb(209,222,236)"/><rect x="16" y="26" width="16" height="1" fill="rgb(238,243,248)"/><rect x="32" y="26" width="5" height="1" fill="rgb(209,222,236)"/><rect x="37" y="26" width="1" height="1" fill="rgb(179,191,205)"/><rect x="38" y="26" width="1" height="1" fill="rgb(170,182,195)"/><rect x="9" y="27" width="1" height="1" fill="rgb(200,215,231)"/><rect x="10" y="27" width="1" height="1" fill="rgb(170,182,195)"/><rect x="11" y="27" width="5" height="1" fill="rgb(209,222,236)"/><rect x="16" y="27" width="5" height="1" fill="rgb(238,243,248)"/><rect x="21" y="27" width="1" height="1" fill="rgb(237,242,247)"/><rect x="22" y="27" width="4" height="1" fill="rgb(209,222,236)"/><rect x="26" y="27" width="6" height="1" fill="rgb(238,243,248)"/><rect x="32" y="27" width="5" height="1" fill="rgb(209,222,236)"/><rect x="37" y="27" width="1" height="1" fill="rgb(170,182,195)"/><rect x="38" y="27" width="1" height="1" fill="rgb(200,215,231)"/><rect x="10" y="28" width="1" height="1" fill="rgb(190,204,219)"/><rect x="11" y="28" width="1" height="1" fill="rgb(170,182,195)"/><rect x="12" y="28" width="1" height="1" fill="rgb(202,215,229)"/><rect x="13" y="28" width="2" height="1" fill="rgb(209,222,236)"/><rect x="15" y="28" width="4" height="1" fill="rgb(238,243,248)"/><rect x="19" y="28" width="1" height="1" fill="rgb(220,230,240)"/><rect x="20" y="28" width="8" height="1" fill="rgb(209,222,236)"/><rect x="28" y="28" width="5" height="1" fill="rgb(238,243,248)"/><rect x="33" y="28" width="2" height="1" fill="rgb(209,222,236)"/><rect x="35" y="28" width="1" height="1" fill="rgb(179,191,205)"/><rect x="36" y="28" width="1" height="1" fill="rgb(170,182,195)"/><rect x="37" y="28" width="1" height="1" fill="rgb(200,215,231)"/><rect x="12" y="29" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="29" width="5" height="1" fill="rgb(238,243,248)"/><rect x="19" y="29" width="10" height="1" fill="rgb(209,222,236)"/><rect x="29" y="29" width="4" height="1" fill="rgb(238,243,248)"/><rect x="33" y="29" width="1" height="1" fill="rgb(200,204,207)"/><rect x="34" y="29" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="30" width="3" height="1" fill="rgb(43,43,43)"/><rect x="17" y="30" width="1" height="1" fill="rgb(76,77,79)"/><rect x="18" y="30" width="2" height="1" fill="rgb(238,243,248)"/><rect x="20" y="30" width="1" height="1" fill="rgb(211,224,237)"/><rect x="21" y="30" width="6" height="1" fill="rgb(209,222,236)"/><rect x="27" y="30" width="1" height="1" fill="rgb(222,232,242)"/><rect x="28" y="30" width="2" height="1" fill="rgb(238,243,248)"/><rect x="30" y="30" width="1" height="1" fill="rgb(50,51,51)"/><rect x="31" y="30" width="3" height="1" fill="rgb(43,43,43)"/><rect x="17" y="31" width="14" height="1" fill="rgb(43,43,43)"/><rect x="11" y="34" width="1" height="1" fill="rgb(90,167,217)"/><rect x="23" y="34" width="1" height="1" fill="rgb(90,167,217)"/><rect x="24" y="34" width="1" height="1" fill="rgb(88,166,215)"/><rect x="36" y="34" width="1" height="1" fill="rgb(90,167,217)"/><rect x="8" y="35" width="1" height="1" fill="rgb(90,167,217)"/><rect x="10" y="35" width="2" height="1" fill="rgb(90,167,217)"/><rect x="23" y="35" width="1" height="1" fill="rgb(90,167,217)"/><rect x="24" y="35" width="1" height="1" fill="rgb(88,166,215)"/><rect x="36" y="35" width="1" height="1" fill="rgb(90,167,217)"/><rect x="9" y="36" width="2" height="1" fill="rgb(90,167,217)"/><rect x="23" y="36" width="1" height="1" fill="rgb(90,167,217)"/><rect x="24" y="36" width="1" height="1" fill="rgb(88,166,215)"/><rect x="37" y="36" width="1" height="1" fill="rgb(90,167,217)"/><rect x="40" y="36" width="1" height="1" fill="rgb(90,167,217)"/><rect x="9" y="37" width="2" height="1" fill="rgb(90,167,217)"/><rect x="37" y="37" width="1" height="1" fill="rgb(90,167,217)"/><rect x="41" y="37" width="1" height="1" fill="rgb(90,167,217)"/><rect x="8" y="38" width="1" height="1" fill="rgb(90,167,217)"/><rect x="41" y="38" width="1" height="1" fill="rgb(90,167,217)"/><rect x="40" y="39" width="1" height="1" fill="rgb(87,165,216)"/><rect x="14" y="41" width="8" height="1" fill="rgb(43,43,43)"/><rect x="28" y="41" width="1" height="1" fill="rgb(41,41,41)"/><rect x="29" y="41" width="5" height="1" fill="rgb(43,43,43)"/><rect x="34" y="41" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="42" width="3" height="1" fill="rgb(43,43,43)"/><rect x="15" y="42" width="2" height="1" fill="rgb(248,244,227)"/><rect x="17" y="42" width="4" height="1" fill="rgb(240,147,43)"/><rect x="21" y="42" width="1" height="1" fill="rgb(160,105,43)"/><rect x="22" y="42" width="2" height="1" fill="rgb(43,43,43)"/><rect x="26" y="42" width="3" height="1" fill="rgb(43,43,43)"/><rect x="29" y="42" width="2" height="1" fill="rgb(248,244,227)"/><rect x="31" y="42" width="2" height="1" fill="rgb(240,147,43)"/><rect x="33" y="42" width="1" height="1" fill="rgb(218,135,43)"/><rect x="34" y="42" width="3" height="1" fill="rgb(43,43,43)"/><rect x="11" y="43" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="43" width="2" height="1" fill="rgb(248,244,227)"/><rect x="14" y="43" width="1" height="1" fill="rgb(246,226,193)"/><rect x="15" y="43" width="1" height="1" fill="rgb(240,147,43)"/><rect x="16" y="43" width="1" height="1" fill="rgb(241,160,66)"/><rect x="17" y="43" width="2" height="1" fill="rgb(248,244,227)"/><rect x="19" y="43" width="5" height="1" fill="rgb(240,147,43)"/><rect x="24" y="43" width="2" height="1" fill="rgb(43,43,43)"/><rect x="26" y="43" width="1" height="1" fill="rgb(63,64,64)"/><rect x="27" y="43" width="2" height="1" fill="rgb(248,244,227)"/><rect x="29" y="43" width="2" height="1" fill="rgb(240,147,43)"/><rect x="31" y="43" width="2" height="1" fill="rgb(248,244,227)"/><rect x="33" y="43" width="3" height="1" fill="rgb(240,147,43)"/><rect x="36" y="43" width="2" height="1" fill="rgb(43,43,43)"/><rect x="11" y="44" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="44" width="2" height="1" fill="rgb(240,147,43)"/><rect x="14" y="44" width="2" height="1" fill="rgb(248,244,227)"/><rect x="16" y="44" width="1" height="1" fill="rgb(242,171,89)"/><rect x="17" y="44" width="7" height="1" fill="rgb(240,147,43)"/><rect x="24" y="44" width="2" height="1" fill="rgb(43,43,43)"/><rect x="26" y="44" width="2" height="1" fill="rgb(240,147,43)"/><rect x="28" y="44" width="1" height="1" fill="rgb(246,226,193)"/><rect x="29" y="44" width="2" height="1" fill="rgb(248,244,227)"/><rect x="31" y="44" width="6" height="1" fill="rgb(240,147,43)"/><rect x="37" y="44" width="1" height="1" fill="rgb(43,43,43)"/><rect x="11" y="45" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="45" width="1" height="1" fill="rgb(84,64,43)"/><rect x="13" y="45" width="11" height="1" fill="rgb(240,147,43)"/><rect x="24" y="45" width="3" height="1" fill="rgb(43,43,43)"/><rect x="27" y="45" width="9" height="1" fill="rgb(240,147,43)"/><rect x="36" y="45" width="1" height="1" fill="rgb(128,87,43)"/><rect x="37" y="45" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="46" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="46" width="1" height="1" fill="rgb(227,140,43)"/><rect x="15" y="46" width="7" height="1" fill="rgb(240,147,43)"/><rect x="22" y="46" width="2" height="1" fill="rgb(43,43,43)"/><rect x="26" y="46" width="3" height="1" fill="rgb(43,43,43)"/><rect x="29" y="46" width="5" height="1" fill="rgb(240,147,43)"/><rect x="34" y="46" width="1" height="1" fill="rgb(102,74,43)"/><rect x="35" y="46" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="47" width="9" height="1" fill="rgb(43,43,43)"/><rect x="28" y="47" width="7" height="1" fill="rgb(43,43,43)"/></svg>`,

  mascuevos: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="22" y="6" width="5" height="1" fill="rgb(43,43,43)"/><rect x="20" y="7" width="2" height="1" fill="rgb(43,43,43)"/><rect x="22" y="7" width="1" height="1" fill="rgb(235,229,212)"/><rect x="23" y="7" width="3" height="1" fill="rgb(253,246,227)"/><rect x="26" y="7" width="3" height="1" fill="rgb(43,43,43)"/><rect x="29" y="7" width="1" height="1" fill="rgb(40,40,40)"/><rect x="18" y="8" width="1" height="1" fill="rgb(41,41,41)"/><rect x="19" y="8" width="1" height="1" fill="rgb(43,43,43)"/><rect x="20" y="8" width="9" height="1" fill="rgb(253,246,227)"/><rect x="29" y="8" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="9" width="4" height="1" fill="rgb(232,223,200)"/><rect x="19" y="9" width="11" height="1" fill="rgb(253,246,227)"/><rect x="30" y="9" width="1" height="1" fill="rgb(45,45,45)"/><rect x="31" y="9" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="10" width="1" height="1" fill="rgb(232,223,200)"/><rect x="17" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="18" y="10" width="13" height="1" fill="rgb(253,246,227)"/><rect x="31" y="10" width="1" height="1" fill="rgb(168,164,152)"/><rect x="32" y="10" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="17" y="11" width="15" height="1" fill="rgb(253,246,227)"/><rect x="32" y="11" width="1" height="1" fill="rgb(63,61,58)"/><rect x="33" y="11" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="12" width="16" height="1" fill="rgb(253,246,227)"/><rect x="33" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="16" y="13" width="18" height="1" fill="rgb(253,246,227)"/><rect x="34" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="14" width="2" height="1" fill="rgb(43,43,43)"/><rect x="16" y="14" width="18" height="1" fill="rgb(253,246,227)"/><rect x="34" y="14" width="1" height="1" fill="rgb(54,54,52)"/><rect x="35" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="15" width="20" height="1" fill="rgb(253,246,227)"/><rect x="35" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="16" width="20" height="1" fill="rgb(253,246,227)"/><rect x="35" y="16" width="2" height="1" fill="rgb(43,43,43)"/><rect x="13" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="17" width="1" height="1" fill="rgb(246,239,221)"/><rect x="15" y="17" width="3" height="1" fill="rgb(253,246,227)"/><rect x="18" y="17" width="3" height="1" fill="rgb(17,17,17)"/><rect x="21" y="17" width="1" height="1" fill="rgb(94,92,86)"/><rect x="22" y="17" width="5" height="1" fill="rgb(253,246,227)"/><rect x="27" y="17" width="1" height="1" fill="rgb(22,22,22)"/><rect x="28" y="17" width="3" height="1" fill="rgb(17,17,17)"/><rect x="31" y="17" width="5" height="1" fill="rgb(253,246,227)"/><rect x="36" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="18" width="6" height="1" fill="rgb(253,246,227)"/><rect x="20" y="18" width="1" height="1" fill="rgb(248,241,223)"/><rect x="21" y="18" width="1" height="1" fill="rgb(17,17,17)"/><rect x="22" y="18" width="1" height="1" fill="rgb(203,198,184)"/><rect x="23" y="18" width="3" height="1" fill="rgb(253,246,227)"/><rect x="26" y="18" width="2" height="1" fill="rgb(17,17,17)"/><rect x="28" y="18" width="8" height="1" fill="rgb(253,246,227)"/><rect x="36" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="19" width="5" height="1" fill="rgb(253,246,227)"/><rect x="19" y="19" width="1" height="1" fill="rgb(213,208,192)"/><rect x="20" y="19" width="1" height="1" fill="rgb(17,17,17)"/><rect x="21" y="19" width="1" height="1" fill="rgb(255,255,255)"/><rect x="22" y="19" width="1" height="1" fill="rgb(18,18,18)"/><rect x="23" y="19" width="3" height="1" fill="rgb(253,246,227)"/><rect x="26" y="19" width="2" height="1" fill="rgb(17,17,17)"/><rect x="28" y="19" width="1" height="1" fill="rgb(255,255,255)"/><rect x="29" y="19" width="7" height="1" fill="rgb(253,246,227)"/><rect x="36" y="19" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="19" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="20" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="20" width="5" height="1" fill="rgb(253,246,227)"/><rect x="19" y="20" width="1" height="1" fill="rgb(98,97,91)"/><rect x="20" y="20" width="3" height="1" fill="rgb(17,17,17)"/><rect x="23" y="20" width="3" height="1" fill="rgb(253,246,227)"/><rect x="26" y="20" width="3" height="1" fill="rgb(17,17,17)"/><rect x="29" y="20" width="7" height="1" fill="rgb(253,246,227)"/><rect x="36" y="20" width="1" height="1" fill="rgb(188,183,169)"/><rect x="37" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="21" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="21" width="7" height="1" fill="rgb(253,246,227)"/><rect x="20" y="21" width="2" height="1" fill="rgb(17,17,17)"/><rect x="22" y="21" width="5" height="1" fill="rgb(253,246,227)"/><rect x="27" y="21" width="1" height="1" fill="rgb(17,17,17)"/><rect x="28" y="21" width="1" height="1" fill="rgb(41,41,41)"/><rect x="29" y="21" width="8" height="1" fill="rgb(253,246,227)"/><rect x="37" y="21" width="1" height="1" fill="rgb(54,54,52)"/><rect x="38" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="40" y="21" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="22" width="3" height="1" fill="rgb(253,246,227)"/><rect x="16" y="22" width="1" height="1" fill="rgb(253,242,225)"/><rect x="17" y="22" width="2" height="1" fill="rgb(248,186,195)"/><rect x="19" y="22" width="11" height="1" fill="rgb(253,246,227)"/><rect x="30" y="22" width="2" height="1" fill="rgb(248,186,195)"/><rect x="32" y="22" width="4" height="1" fill="rgb(253,246,227)"/><rect x="36" y="22" width="1" height="1" fill="rgb(217,201,163)"/><rect x="37" y="22" width="1" height="1" fill="rgb(109,102,88)"/><rect x="38" y="22" width="1" height="1" fill="rgb(168,164,152)"/><rect x="39" y="22" width="1" height="1" fill="rgb(155,151,142)"/><rect x="40" y="22" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="23" width="3" height="1" fill="rgb(253,246,227)"/><rect x="16" y="23" width="4" height="1" fill="rgb(248,186,195)"/><rect x="20" y="23" width="9" height="1" fill="rgb(253,246,227)"/><rect x="29" y="23" width="4" height="1" fill="rgb(248,186,195)"/><rect x="33" y="23" width="2" height="1" fill="rgb(253,246,227)"/><rect x="35" y="23" width="1" height="1" fill="rgb(217,201,163)"/><rect x="38" y="23" width="1" height="1" fill="rgb(43,43,43)"/><rect x="12" y="24" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="24" width="4" height="1" fill="rgb(253,246,227)"/><rect x="17" y="24" width="1" height="1" fill="rgb(248,186,195)"/><rect x="18" y="24" width="1" height="1" fill="rgb(252,215,210)"/><rect x="19" y="24" width="3" height="1" fill="rgb(253,246,227)"/><rect x="22" y="24" width="1" height="1" fill="rgb(246,239,221)"/><rect x="23" y="24" width="4" height="1" fill="rgb(253,246,227)"/><rect x="27" y="24" width="1" height="1" fill="rgb(48,47,46)"/><rect x="28" y="24" width="2" height="1" fill="rgb(253,246,227)"/><rect x="30" y="24" width="1" height="1" fill="rgb(250,198,201)"/><rect x="31" y="24" width="1" height="1" fill="rgb(248,186,195)"/><rect x="32" y="24" width="3" height="1" fill="rgb(253,246,227)"/><rect x="35" y="24" width="1" height="1" fill="rgb(217,201,163)"/><rect x="42" y="24" width="1" height="1" fill="rgb(217,201,163)"/><rect x="12" y="25" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="25" width="9" height="1" fill="rgb(253,246,227)"/><rect x="22" y="25" width="6" height="1" fill="rgb(17,17,17)"/><rect x="28" y="25" width="7" height="1" fill="rgb(253,246,227)"/><rect x="35" y="25" width="1" height="1" fill="rgb(124,116,99)"/><rect x="42" y="25" width="1" height="1" fill="rgb(217,201,163)"/><rect x="12" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="26" width="22" height="1" fill="rgb(253,246,227)"/><rect x="35" y="26" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="26" width="1" height="1" fill="rgb(217,201,163)"/><rect x="11" y="27" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="27" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="27" width="23" height="1" fill="rgb(253,246,227)"/><rect x="36" y="27" width="1" height="1" fill="rgb(217,201,163)"/><rect x="11" y="28" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="28" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="28" width="22" height="1" fill="rgb(253,246,227)"/><rect x="35" y="28" width="1" height="1" fill="rgb(217,201,163)"/><rect x="36" y="28" width="1" height="1" fill="rgb(215,199,161)"/><rect x="11" y="29" width="1" height="1" fill="rgb(41,41,41)"/><rect x="12" y="29" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="29" width="22" height="1" fill="rgb(253,246,227)"/><rect x="35" y="29" width="1" height="1" fill="rgb(217,201,163)"/><rect x="12" y="30" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="30" width="21" height="1" fill="rgb(253,246,227)"/><rect x="34" y="30" width="1" height="1" fill="rgb(100,94,82)"/><rect x="35" y="30" width="1" height="1" fill="rgb(119,112,95)"/><rect x="12" y="31" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="31" width="21" height="1" fill="rgb(253,246,227)"/><rect x="34" y="31" width="1" height="1" fill="rgb(100,94,82)"/><rect x="12" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="32" width="21" height="1" fill="rgb(253,246,227)"/><rect x="34" y="32" width="1" height="1" fill="rgb(43,43,43)"/><rect x="35" y="32" width="1" height="1" fill="rgb(217,201,163)"/><rect x="41" y="32" width="1" height="1" fill="rgb(217,201,163)"/><rect x="12" y="33" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="33" width="22" height="1" fill="rgb(253,246,227)"/><rect x="35" y="33" width="1" height="1" fill="rgb(217,201,163)"/><rect x="12" y="34" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="34" width="22" height="1" fill="rgb(253,246,227)"/><rect x="35" y="34" width="2" height="1" fill="rgb(43,43,43)"/><rect x="12" y="35" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="35" width="1" height="1" fill="rgb(45,45,45)"/><rect x="14" y="35" width="20" height="1" fill="rgb(253,246,227)"/><rect x="34" y="35" width="2" height="1" fill="rgb(43,43,43)"/><rect x="36" y="35" width="1" height="1" fill="rgb(253,246,227)"/><rect x="37" y="35" width="1" height="1" fill="rgb(207,202,187)"/><rect x="38" y="35" width="1" height="1" fill="rgb(43,43,43)"/><rect x="13" y="36" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="36" width="20" height="1" fill="rgb(253,246,227)"/><rect x="34" y="36" width="3" height="1" fill="rgb(43,43,43)"/><rect x="13" y="37" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="37" width="18" height="1" fill="rgb(253,246,227)"/><rect x="33" y="37" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="38" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="38" width="1" height="1" fill="rgb(127,125,118)"/><rect x="16" y="38" width="16" height="1" fill="rgb(253,246,227)"/><rect x="32" y="38" width="2" height="1" fill="rgb(43,43,43)"/><rect x="15" y="39" width="2" height="1" fill="rgb(43,43,43)"/><rect x="17" y="39" width="14" height="1" fill="rgb(253,246,227)"/><rect x="31" y="39" width="2" height="1" fill="rgb(43,43,43)"/><rect x="16" y="40" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="40" width="1" height="1" fill="rgb(182,177,164)"/><rect x="19" y="40" width="10" height="1" fill="rgb(253,246,227)"/><rect x="29" y="40" width="1" height="1" fill="rgb(89,87,82)"/><rect x="30" y="40" width="2" height="1" fill="rgb(43,43,43)"/><rect x="18" y="41" width="4" height="1" fill="rgb(43,43,43)"/><rect x="22" y="41" width="1" height="1" fill="rgb(159,154,143)"/><rect x="23" y="41" width="1" height="1" fill="rgb(253,246,227)"/><rect x="24" y="41" width="1" height="1" fill="rgb(250,243,224)"/><rect x="25" y="41" width="1" height="1" fill="rgb(135,131,123)"/><rect x="26" y="41" width="4" height="1" fill="rgb(43,43,43)"/><rect x="21" y="42" width="6" height="1" fill="rgb(43,43,43)"/></svg>`,

  valla: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="22" y="3" width="1" height="1" fill="rgb(28,28,30)"/><rect x="22" y="4" width="2" height="1" fill="rgb(28,28,30)"/><rect x="21" y="5" width="1" height="1" fill="rgb(28,28,30)"/><rect x="22" y="5" width="1" height="1" fill="rgb(74,18,89)"/><rect x="23" y="5" width="1" height="1" fill="rgb(28,28,30)"/><rect x="21" y="6" width="1" height="1" fill="rgb(28,28,30)"/><rect x="22" y="6" width="2" height="1" fill="rgb(74,18,89)"/><rect x="24" y="6" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="7" width="1" height="1" fill="rgb(28,28,30)"/><rect x="21" y="7" width="3" height="1" fill="rgb(74,18,89)"/><rect x="24" y="7" width="1" height="1" fill="rgb(73,18,88)"/><rect x="25" y="7" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="8" width="1" height="1" fill="rgb(27,27,29)"/><rect x="20" y="8" width="1" height="1" fill="rgb(39,25,45)"/><rect x="21" y="8" width="4" height="1" fill="rgb(74,18,89)"/><rect x="25" y="8" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="9" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="9" width="6" height="1" fill="rgb(74,18,89)"/><rect x="26" y="9" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="10" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="10" width="1" height="1" fill="rgb(64,20,76)"/><rect x="20" y="10" width="7" height="1" fill="rgb(74,18,89)"/><rect x="27" y="10" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="11" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="11" width="8" height="1" fill="rgb(74,18,89)"/><rect x="27" y="11" width="1" height="1" fill="rgb(37,26,41)"/><rect x="28" y="11" width="1" height="1" fill="rgb(28,28,30)"/><rect x="17" y="12" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="12" width="10" height="1" fill="rgb(74,18,89)"/><rect x="28" y="12" width="1" height="1" fill="rgb(28,28,30)"/><rect x="17" y="13" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="13" width="11" height="1" fill="rgb(74,18,89)"/><rect x="29" y="13" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="14" width="1" height="1" fill="rgb(28,28,30)"/><rect x="17" y="14" width="13" height="1" fill="rgb(74,18,89)"/><rect x="30" y="14" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="15" width="1" height="1" fill="rgb(28,28,30)"/><rect x="17" y="15" width="13" height="1" fill="rgb(74,18,89)"/><rect x="30" y="15" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="15" width="1" height="1" fill="rgb(25,25,28)"/><rect x="15" y="16" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="16" width="15" height="1" fill="rgb(74,18,89)"/><rect x="31" y="16" width="1" height="1" fill="rgb(28,28,30)"/><rect x="15" y="17" width="18" height="1" fill="rgb(28,28,30)"/><rect x="13" y="18" width="2" height="1" fill="rgb(28,28,30)"/><rect x="15" y="18" width="1" height="1" fill="rgb(91,51,117)"/><rect x="16" y="18" width="4" height="1" fill="rgb(122,63,160)"/><rect x="20" y="18" width="1" height="1" fill="rgb(120,62,157)"/><rect x="21" y="18" width="6" height="1" fill="rgb(28,28,30)"/><rect x="27" y="18" width="5" height="1" fill="rgb(122,63,160)"/><rect x="32" y="18" width="1" height="1" fill="rgb(68,43,86)"/><rect x="33" y="18" width="2" height="1" fill="rgb(28,28,30)"/><rect x="12" y="19" width="1" height="1" fill="rgb(28,28,30)"/><rect x="13" y="19" width="6" height="1" fill="rgb(122,63,160)"/><rect x="19" y="19" width="2" height="1" fill="rgb(28,28,30)"/><rect x="21" y="19" width="6" height="1" fill="rgb(168,181,160)"/><rect x="27" y="19" width="2" height="1" fill="rgb(28,28,30)"/><rect x="29" y="19" width="6" height="1" fill="rgb(122,63,160)"/><rect x="35" y="19" width="1" height="1" fill="rgb(28,28,30)"/><rect x="12" y="20" width="2" height="1" fill="rgb(28,28,30)"/><rect x="14" y="20" width="1" height="1" fill="rgb(33,29,36)"/><rect x="15" y="20" width="3" height="1" fill="rgb(122,63,160)"/><rect x="18" y="20" width="5" height="1" fill="rgb(28,28,30)"/><rect x="23" y="20" width="2" height="1" fill="rgb(168,181,160)"/><rect x="25" y="20" width="4" height="1" fill="rgb(28,28,30)"/><rect x="29" y="20" width="1" height="1" fill="rgb(37,31,41)"/><rect x="30" y="20" width="3" height="1" fill="rgb(122,63,160)"/><rect x="33" y="20" width="3" height="1" fill="rgb(28,28,30)"/><rect x="13" y="21" width="1" height="1" fill="rgb(28,28,30)"/><rect x="14" y="21" width="1" height="1" fill="rgb(121,130,117)"/><rect x="15" y="21" width="4" height="1" fill="rgb(28,28,30)"/><rect x="19" y="21" width="4" height="1" fill="rgb(207,230,239)"/><rect x="23" y="21" width="2" height="1" fill="rgb(28,28,30)"/><rect x="25" y="21" width="4" height="1" fill="rgb(207,230,239)"/><rect x="29" y="21" width="4" height="1" fill="rgb(28,28,30)"/><rect x="33" y="21" width="1" height="1" fill="rgb(116,124,112)"/><rect x="34" y="21" width="1" height="1" fill="rgb(28,28,30)"/><rect x="14" y="22" width="1" height="1" fill="rgb(28,28,30)"/><rect x="15" y="22" width="2" height="1" fill="rgb(168,181,160)"/><rect x="17" y="22" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="22" width="2" height="1" fill="rgb(207,230,239)"/><rect x="20" y="22" width="1" height="1" fill="rgb(255,255,255)"/><rect x="21" y="22" width="2" height="1" fill="rgb(207,230,239)"/><rect x="23" y="22" width="1" height="1" fill="rgb(93,101,106)"/><rect x="24" y="22" width="1" height="1" fill="rgb(75,81,86)"/><rect x="25" y="22" width="1" height="1" fill="rgb(207,230,239)"/><rect x="26" y="22" width="1" height="1" fill="rgb(255,255,255)"/><rect x="27" y="22" width="3" height="1" fill="rgb(207,230,239)"/><rect x="30" y="22" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="22" width="1" height="1" fill="rgb(168,181,160)"/><rect x="32" y="22" width="1" height="1" fill="rgb(166,179,158)"/><rect x="33" y="22" width="1" height="1" fill="rgb(28,28,30)"/><rect x="15" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="23" width="1" height="1" fill="rgb(168,181,160)"/><rect x="17" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="23" width="2" height="1" fill="rgb(207,230,239)"/><rect x="20" y="23" width="1" height="1" fill="rgb(216,235,243)"/><rect x="21" y="23" width="1" height="1" fill="rgb(199,221,230)"/><rect x="22" y="23" width="1" height="1" fill="rgb(207,230,239)"/><rect x="23" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="24" y="23" width="2" height="1" fill="rgb(207,230,239)"/><rect x="26" y="23" width="1" height="1" fill="rgb(216,235,243)"/><rect x="27" y="23" width="1" height="1" fill="rgb(93,101,106)"/><rect x="28" y="23" width="2" height="1" fill="rgb(207,230,239)"/><rect x="30" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="23" width="1" height="1" fill="rgb(168,181,160)"/><rect x="32" y="23" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="24" width="2" height="1" fill="rgb(28,28,30)"/><rect x="18" y="24" width="2" height="1" fill="rgb(207,230,239)"/><rect x="20" y="24" width="2" height="1" fill="rgb(28,28,30)"/><rect x="22" y="24" width="1" height="1" fill="rgb(207,230,239)"/><rect x="23" y="24" width="1" height="1" fill="rgb(28,28,30)"/><rect x="24" y="24" width="2" height="1" fill="rgb(207,230,239)"/><rect x="26" y="24" width="2" height="1" fill="rgb(28,28,30)"/><rect x="28" y="24" width="1" height="1" fill="rgb(93,101,106)"/><rect x="29" y="24" width="1" height="1" fill="rgb(207,230,239)"/><rect x="30" y="24" width="2" height="1" fill="rgb(28,28,30)"/><rect x="17" y="25" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="25" width="5" height="1" fill="rgb(207,230,239)"/><rect x="23" y="25" width="1" height="1" fill="rgb(160,177,184)"/><rect x="24" y="25" width="1" height="1" fill="rgb(28,28,30)"/><rect x="25" y="25" width="3" height="1" fill="rgb(207,230,239)"/><rect x="28" y="25" width="5" height="1" fill="rgb(28,28,30)"/><rect x="40" y="25" width="3" height="1" fill="rgb(28,28,30)"/><rect x="43" y="25" width="1" height="1" fill="rgb(65,64,62)"/><rect x="44" y="25" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="26" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="26" width="4" height="1" fill="rgb(207,230,239)"/><rect x="23" y="26" width="2" height="1" fill="rgb(28,28,30)"/><rect x="25" y="26" width="1" height="1" fill="rgb(99,108,113)"/><rect x="26" y="26" width="2" height="1" fill="rgb(207,230,239)"/><rect x="28" y="26" width="1" height="1" fill="rgb(28,28,30)"/><rect x="29" y="26" width="4" height="1" fill="rgb(253,246,227)"/><rect x="33" y="26" width="6" height="1" fill="rgb(28,28,30)"/><rect x="39" y="26" width="1" height="1" fill="rgb(65,64,62)"/><rect x="40" y="26" width="4" height="1" fill="rgb(253,246,227)"/><rect x="44" y="26" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="27" width="1" height="1" fill="rgb(26,26,28)"/><rect x="19" y="27" width="4" height="1" fill="rgb(28,28,30)"/><rect x="23" y="27" width="2" height="1" fill="rgb(168,181,160)"/><rect x="25" y="27" width="4" height="1" fill="rgb(28,28,30)"/><rect x="29" y="27" width="7" height="1" fill="rgb(253,246,227)"/><rect x="36" y="27" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="27" width="7" height="1" fill="rgb(253,246,227)"/><rect x="44" y="27" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="28" width="2" height="1" fill="rgb(28,28,30)"/><rect x="21" y="28" width="1" height="1" fill="rgb(168,181,160)"/><rect x="22" y="28" width="1" height="1" fill="rgb(95,102,93)"/><rect x="23" y="28" width="2" height="1" fill="rgb(28,28,30)"/><rect x="25" y="28" width="2" height="1" fill="rgb(168,181,160)"/><rect x="27" y="28" width="2" height="1" fill="rgb(28,28,30)"/><rect x="29" y="28" width="1" height="1" fill="rgb(253,246,227)"/><rect x="30" y="28" width="1" height="1" fill="rgb(178,173,161)"/><rect x="31" y="28" width="5" height="1" fill="rgb(253,246,227)"/><rect x="36" y="28" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="28" width="5" height="1" fill="rgb(253,246,227)"/><rect x="42" y="28" width="1" height="1" fill="rgb(103,101,96)"/><rect x="43" y="28" width="1" height="1" fill="rgb(253,246,227)"/><rect x="44" y="28" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="29" width="9" height="1" fill="rgb(28,28,30)"/><rect x="29" y="29" width="3" height="1" fill="rgb(253,246,227)"/><rect x="32" y="29" width="2" height="1" fill="rgb(28,28,30)"/><rect x="34" y="29" width="1" height="1" fill="rgb(170,165,154)"/><rect x="35" y="29" width="1" height="1" fill="rgb(253,246,227)"/><rect x="36" y="29" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="29" width="1" height="1" fill="rgb(253,246,227)"/><rect x="38" y="29" width="1" height="1" fill="rgb(110,108,102)"/><rect x="39" y="29" width="2" height="1" fill="rgb(28,28,30)"/><rect x="41" y="29" width="3" height="1" fill="rgb(253,246,227)"/><rect x="44" y="29" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="30" width="1" height="1" fill="rgb(34,28,38)"/><rect x="21" y="30" width="1" height="1" fill="rgb(28,28,30)"/><rect x="22" y="30" width="1" height="1" fill="rgb(49,36,59)"/><rect x="23" y="30" width="2" height="1" fill="rgb(122,63,160)"/><rect x="25" y="30" width="2" height="1" fill="rgb(28,28,30)"/><rect x="27" y="30" width="1" height="1" fill="rgb(90,42,106)"/><rect x="28" y="30" width="1" height="1" fill="rgb(28,28,30)"/><rect x="29" y="30" width="7" height="1" fill="rgb(253,246,227)"/><rect x="36" y="30" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="30" width="7" height="1" fill="rgb(253,246,227)"/><rect x="44" y="30" width="1" height="1" fill="rgb(28,28,30)"/><rect x="18" y="31" width="1" height="1" fill="rgb(88,40,105)"/><rect x="19" y="31" width="3" height="1" fill="rgb(90,42,106)"/><rect x="22" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="23" y="31" width="1" height="1" fill="rgb(49,36,59)"/><rect x="24" y="31" width="2" height="1" fill="rgb(28,28,30)"/><rect x="26" y="31" width="2" height="1" fill="rgb(90,42,106)"/><rect x="28" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="29" y="31" width="1" height="1" fill="rgb(253,246,227)"/><rect x="30" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="31" width="5" height="1" fill="rgb(253,246,227)"/><rect x="36" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="37" y="31" width="5" height="1" fill="rgb(253,246,227)"/><rect x="42" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="43" y="31" width="1" height="1" fill="rgb(253,246,227)"/><rect x="44" y="31" width="1" height="1" fill="rgb(28,28,30)"/><rect x="17" y="32" width="3" height="1" fill="rgb(90,42,106)"/><rect x="20" y="32" width="1" height="1" fill="rgb(28,28,30)"/><rect x="21" y="32" width="2" height="1" fill="rgb(90,42,106)"/><rect x="23" y="32" width="2" height="1" fill="rgb(28,28,30)"/><rect x="25" y="32" width="2" height="1" fill="rgb(90,42,106)"/><rect x="27" y="32" width="2" height="1" fill="rgb(28,28,30)"/><rect x="29" y="32" width="3" height="1" fill="rgb(253,246,227)"/><rect x="32" y="32" width="1" height="1" fill="rgb(155,151,141)"/><rect x="33" y="32" width="3" height="1" fill="rgb(28,28,30)"/><rect x="36" y="32" width="1" height="1" fill="rgb(168,181,160)"/><rect x="37" y="32" width="3" height="1" fill="rgb(28,28,30)"/><rect x="40" y="32" width="1" height="1" fill="rgb(223,217,201)"/><rect x="41" y="32" width="3" height="1" fill="rgb(253,246,227)"/><rect x="44" y="32" width="1" height="1" fill="rgb(28,28,30)"/><rect x="16" y="33" width="3" height="1" fill="rgb(90,42,106)"/><rect x="20" y="33" width="1" height="1" fill="rgb(34,28,38)"/><rect x="21" y="33" width="6" height="1" fill="rgb(90,42,106)"/><rect x="27" y="33" width="2" height="1" fill="rgb(28,28,30)"/><rect x="29" y="33" width="5" height="1" fill="rgb(253,246,227)"/><rect x="34" y="33" width="1" height="1" fill="rgb(28,28,30)"/><rect x="35" y="33" width="3" height="1" fill="rgb(168,181,160)"/><rect x="38" y="33" width="1" height="1" fill="rgb(28,28,30)"/><rect x="39" y="33" width="5" height="1" fill="rgb(253,246,227)"/><rect x="44" y="33" width="1" height="1" fill="rgb(28,28,30)"/><rect x="15" y="34" width="3" height="1" fill="rgb(90,42,106)"/><rect x="19" y="34" width="1" height="1" fill="rgb(26,26,28)"/><rect x="20" y="34" width="7" height="1" fill="rgb(90,42,106)"/><rect x="27" y="34" width="1" height="1" fill="rgb(33,29,36)"/><rect x="28" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="29" y="34" width="5" height="1" fill="rgb(253,246,227)"/><rect x="34" y="34" width="1" height="1" fill="rgb(128,125,118)"/><rect x="35" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="36" y="34" width="1" height="1" fill="rgb(168,181,160)"/><rect x="37" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="38" y="34" width="6" height="1" fill="rgb(253,246,227)"/><rect x="44" y="34" width="1" height="1" fill="rgb(28,28,30)"/><rect x="13" y="35" width="3" height="1" fill="rgb(28,28,30)"/><rect x="16" y="35" width="1" height="1" fill="rgb(88,40,105)"/><rect x="19" y="35" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="35" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="35" width="1" height="1" fill="rgb(28,28,30)"/><rect x="29" y="35" width="6" height="1" fill="rgb(253,246,227)"/><rect x="35" y="35" width="1" height="1" fill="rgb(170,165,154)"/><rect x="36" y="35" width="1" height="1" fill="rgb(28,28,30)"/><rect x="37" y="35" width="7" height="1" fill="rgb(253,246,227)"/><rect x="44" y="35" width="1" height="1" fill="rgb(28,28,30)"/><rect x="12" y="36" width="1" height="1" fill="rgb(26,26,28)"/><rect x="13" y="36" width="1" height="1" fill="rgb(134,144,129)"/><rect x="14" y="36" width="1" height="1" fill="rgb(168,181,160)"/><rect x="15" y="36" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="36" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="36" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="36" width="3" height="1" fill="rgb(28,28,30)"/><rect x="31" y="36" width="5" height="1" fill="rgb(253,246,227)"/><rect x="36" y="36" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="36" width="5" height="1" fill="rgb(253,246,227)"/><rect x="42" y="36" width="2" height="1" fill="rgb(28,28,30)"/><rect x="44" y="36" width="1" height="1" fill="rgb(27,27,29)"/><rect x="13" y="37" width="1" height="1" fill="rgb(30,29,33)"/><rect x="14" y="37" width="1" height="1" fill="rgb(168,181,160)"/><rect x="15" y="37" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="37" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="37" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="37" width="1" height="1" fill="rgb(28,28,30)"/><rect x="31" y="37" width="4" height="1" fill="rgb(28,28,30)"/><rect x="35" y="37" width="1" height="1" fill="rgb(253,246,227)"/><rect x="36" y="37" width="1" height="1" fill="rgb(216,30,91)"/><rect x="37" y="37" width="1" height="1" fill="rgb(253,246,227)"/><rect x="38" y="37" width="3" height="1" fill="rgb(28,28,30)"/><rect x="41" y="37" width="1" height="1" fill="rgb(26,26,28)"/><rect x="13" y="38" width="2" height="1" fill="rgb(28,28,30)"/><rect x="19" y="38" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="38" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="38" width="1" height="1" fill="rgb(28,28,30)"/><rect x="35" y="38" width="2" height="1" fill="rgb(28,28,30)"/><rect x="37" y="38" width="1" height="1" fill="rgb(26,26,28)"/><rect x="19" y="39" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="39" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="39" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="40" width="1" height="1" fill="rgb(28,28,30)"/><rect x="20" y="40" width="8" height="1" fill="rgb(90,42,106)"/><rect x="28" y="40" width="1" height="1" fill="rgb(28,28,30)"/><rect x="19" y="41" width="2" height="1" fill="rgb(28,28,30)"/><rect x="21" y="41" width="1" height="1" fill="rgb(59,42,63)"/><rect x="22" y="41" width="4" height="1" fill="rgb(28,28,30)"/><rect x="26" y="41" width="1" height="1" fill="rgb(59,42,63)"/><rect x="27" y="41" width="2" height="1" fill="rgb(28,28,30)"/><rect x="21" y="42" width="1" height="1" fill="rgb(59,42,63)"/><rect x="26" y="42" width="1" height="1" fill="rgb(59,42,63)"/><rect x="21" y="43" width="1" height="1" fill="rgb(59,42,63)"/><rect x="26" y="43" width="1" height="1" fill="rgb(59,42,63)"/><rect x="18" y="44" width="4" height="1" fill="rgb(28,28,30)"/><rect x="25" y="44" width="1" height="1" fill="rgb(25,25,28)"/><rect x="26" y="44" width="4" height="1" fill="rgb(28,28,30)"/><rect x="17" y="45" width="6" height="1" fill="rgb(28,28,30)"/><rect x="25" y="45" width="6" height="1" fill="rgb(28,28,30)"/><rect x="18" y="46" width="4" height="1" fill="rgb(28,28,30)"/><rect x="25" y="46" width="1" height="1" fill="rgb(26,26,28)"/><rect x="26" y="46" width="4" height="1" fill="rgb(28,28,30)"/></svg>`,
  fantacaldo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" shape-rendering="crispEdges"><rect x="30" y="1" width="1" height="1" fill="rgb(181,199,165)"/><rect x="14" y="2" width="1" height="1" fill="rgb(181,199,165)"/><rect x="23" y="2" width="1" height="1" fill="rgb(181,199,165)"/><rect x="30" y="2" width="1" height="1" fill="rgb(181,199,165)"/><rect x="36" y="2" width="1" height="1" fill="rgb(41,41,41)"/><rect x="37" y="2" width="2" height="1" fill="rgb(43,43,43)"/><rect x="14" y="3" width="1" height="1" fill="rgb(181,199,165)"/><rect x="23" y="3" width="1" height="1" fill="rgb(181,199,165)"/><rect x="29" y="3" width="2" height="1" fill="rgb(181,199,165)"/><rect x="36" y="3" width="1" height="1" fill="rgb(43,43,43)"/><rect x="37" y="3" width="2" height="1" fill="rgb(243,239,228)"/><rect x="39" y="3" width="1" height="1" fill="rgb(43,43,43)"/><rect x="40" y="3" width="1" height="1" fill="rgb(41,41,41)"/><rect x="15" y="4" width="1" height="1" fill="rgb(181,199,165)"/><rect x="23" y="4" width="1" height="1" fill="rgb(181,199,165)"/><rect x="29" y="4" width="1" height="1" fill="rgb(181,199,165)"/><rect x="36" y="4" width="1" height="1" fill="rgb(50,50,49)"/><rect x="37" y="4" width="2" height="1" fill="rgb(243,239,228)"/><rect x="39" y="4" width="1" height="1" fill="rgb(193,191,187)"/><rect x="40" y="4" width="1" height="1" fill="rgb(50,50,49)"/><rect x="15" y="5" width="1" height="1" fill="rgb(181,199,165)"/><rect x="23" y="5" width="1" height="1" fill="rgb(181,199,165)"/><rect x="30" y="5" width="1" height="1" fill="rgb(181,199,165)"/><rect x="36" y="5" width="3" height="1" fill="rgb(43,43,43)"/><rect x="39" y="5" width="2" height="1" fill="rgb(243,239,228)"/><rect x="15" y="6" width="1" height="1" fill="rgb(181,199,165)"/><rect x="22" y="6" width="2" height="1" fill="rgb(181,199,165)"/><rect x="30" y="6" width="1" height="1" fill="rgb(181,199,165)"/><rect x="35" y="6" width="1" height="1" fill="rgb(40,40,40)"/><rect x="36" y="6" width="2" height="1" fill="rgb(243,239,228)"/><rect x="38" y="6" width="1" height="1" fill="rgb(43,43,43)"/><rect x="39" y="6" width="1" height="1" fill="rgb(208,206,201)"/><rect x="40" y="6" width="1" height="1" fill="rgb(43,43,43)"/><rect x="15" y="7" width="1" height="1" fill="rgb(181,199,165)"/><rect x="31" y="7" width="1" height="1" fill="rgb(181,199,165)"/><rect x="35" y="7" width="3" height="1" fill="rgb(243,239,228)"/><rect x="38" y="7" width="1" height="1" fill="rgb(45,44,44)"/><rect x="14" y="8" width="2" height="1" fill="rgb(181,199,165)"/><rect x="34" y="8" width="1" height="1" fill="rgb(221,217,209)"/><rect x="35" y="8" width="2" height="1" fill="rgb(243,239,228)"/><rect x="37" y="8" width="1" height="1" fill="rgb(221,217,209)"/><rect x="14" y="9" width="1" height="1" fill="rgb(181,199,165)"/><rect x="33" y="9" width="1" height="1" fill="rgb(45,44,44)"/><rect x="34" y="9" width="3" height="1" fill="rgb(243,239,228)"/><rect x="26" y="10" width="7" height="1" fill="rgb(43,43,43)"/><rect x="33" y="10" width="3" height="1" fill="rgb(243,239,228)"/><rect x="36" y="10" width="1" height="1" fill="rgb(41,41,41)"/><rect x="24" y="11" width="3" height="1" fill="rgb(43,43,43)"/><rect x="27" y="11" width="5" height="1" fill="rgb(181,101,29)"/><rect x="32" y="11" width="1" height="1" fill="rgb(243,239,228)"/><rect x="33" y="11" width="3" height="1" fill="rgb(43,43,43)"/><rect x="23" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="12" width="6" height="1" fill="rgb(181,101,29)"/><rect x="31" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="33" y="12" width="1" height="1" fill="rgb(208,206,201)"/><rect x="34" y="12" width="2" height="1" fill="rgb(43,43,43)"/><rect x="22" y="13" width="4" height="1" fill="rgb(43,43,43)"/><rect x="26" y="13" width="3" height="1" fill="rgb(181,101,29)"/><rect x="29" y="13" width="1" height="1" fill="rgb(177,99,29)"/><rect x="30" y="13" width="1" height="1" fill="rgb(237,237,237)"/><rect x="31" y="13" width="1" height="1" fill="rgb(255,255,255)"/><rect x="32" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="13" width="2" height="1" fill="rgb(181,101,29)"/><rect x="35" y="13" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="13" width="1" height="1" fill="rgb(40,40,40)"/><rect x="22" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="14" width="2" height="1" fill="rgb(181,101,29)"/><rect x="25" y="14" width="3" height="1" fill="rgb(43,43,43)"/><rect x="28" y="14" width="1" height="1" fill="rgb(181,101,29)"/><rect x="29" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="30" y="14" width="1" height="1" fill="rgb(255,255,255)"/><rect x="31" y="14" width="1" height="1" fill="rgb(17,17,17)"/><rect x="32" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="33" y="14" width="2" height="1" fill="rgb(181,101,29)"/><rect x="35" y="14" width="1" height="1" fill="rgb(111,73,36)"/><rect x="36" y="14" width="1" height="1" fill="rgb(43,43,43)"/><rect x="21" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="22" y="15" width="3" height="1" fill="rgb(181,101,29)"/><rect x="25" y="15" width="1" height="1" fill="rgb(255,255,255)"/><rect x="26" y="15" width="1" height="1" fill="rgb(17,17,17)"/><rect x="27" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="28" y="15" width="2" height="1" fill="rgb(181,101,29)"/><rect x="30" y="15" width="2" height="1" fill="rgb(43,43,43)"/><rect x="32" y="15" width="1" height="1" fill="rgb(143,83,33)"/><rect x="33" y="15" width="2" height="1" fill="rgb(181,101,29)"/><rect x="35" y="15" width="1" height="1" fill="rgb(111,73,36)"/><rect x="36" y="15" width="1" height="1" fill="rgb(43,43,43)"/><rect x="14" y="16" width="7" height="1" fill="rgb(42,42,42)"/><rect x="21" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="22" y="16" width="3" height="1" fill="rgb(181,101,29)"/><rect x="25" y="16" width="1" height="1" fill="rgb(138,136,133)"/><rect x="26" y="16" width="1" height="1" fill="rgb(17,17,17)"/><rect x="27" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="28" y="16" width="7" height="1" fill="rgb(181,101,29)"/><rect x="35" y="16" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="16" width="1" height="1" fill="rgb(41,41,41)"/><rect x="10" y="17" width="5" height="1" fill="rgb(42,42,42)"/><rect x="15" y="17" width="1" height="1" fill="rgb(149,121,61)"/><rect x="16" y="17" width="5" height="1" fill="rgb(210,168,72)"/><rect x="21" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="22" y="17" width="4" height="1" fill="rgb(181,101,29)"/><rect x="26" y="17" width="1" height="1" fill="rgb(70,56,40)"/><rect x="27" y="17" width="8" height="1" fill="rgb(181,101,29)"/><rect x="35" y="17" width="1" height="1" fill="rgb(43,43,43)"/><rect x="36" y="17" width="1" height="1" fill="rgb(42,42,42)"/><rect x="37" y="17" width="1" height="1" fill="rgb(41,41,41)"/><rect x="8" y="18" width="3" height="1" fill="rgb(42,42,42)"/><rect x="11" y="18" width="10" height="1" fill="rgb(210,168,72)"/><rect x="21" y="18" width="1" height="1" fill="rgb(43,43,43)"/><rect x="22" y="18" width="9" height="1" fill="rgb(181,101,29)"/><rect x="31" y="18" width="1" height="1" fill="rgb(248,244,227)"/><rect x="32" y="18" width="2" height="1" fill="rgb(181,101,29)"/><rect x="34" y="18" width="2" height="1" fill="rgb(43,43,43)"/><rect x="36" y="18" width="1" height="1" fill="rgb(210,168,72)"/><rect x="37" y="18" width="3" height="1" fill="rgb(42,42,42)"/><rect x="7" y="19" width="2" height="1" fill="rgb(42,42,42)"/><rect x="9" y="19" width="7" height="1" fill="rgb(210,168,72)"/><rect x="16" y="19" width="1" height="1" fill="rgb(175,142,52)"/><rect x="17" y="19" width="4" height="1" fill="rgb(163,136,45)"/><rect x="21" y="19" width="1" height="1" fill="rgb(100,87,36)"/><rect x="22" y="19" width="1" height="1" fill="rgb(147,106,32)"/><rect x="23" y="19" width="3" height="1" fill="rgb(155,110,31)"/><rect x="26" y="19" width="4" height="1" fill="rgb(182,168,110)"/><rect x="30" y="19" width="1" height="1" fill="rgb(115,95,55)"/><rect x="31" y="19" width="1" height="1" fill="rgb(111,73,36)"/><rect x="32" y="19" width="1" height="1" fill="rgb(181,101,29)"/><rect x="33" y="19" width="2" height="1" fill="rgb(43,43,43)"/><rect x="35" y="19" width="4" height="1" fill="rgb(210,168,72)"/><rect x="39" y="19" width="2" height="1" fill="rgb(42,42,42)"/><rect x="6" y="20" width="1" height="1" fill="rgb(42,42,42)"/><rect x="7" y="20" width="1" height="1" fill="rgb(166,136,68)"/><rect x="8" y="20" width="1" height="1" fill="rgb(189,152,69)"/><rect x="9" y="20" width="6" height="1" fill="rgb(157,130,44)"/><rect x="15" y="20" width="1" height="1" fill="rgb(164,133,47)"/><rect x="16" y="20" width="1" height="1" fill="rgb(186,147,59)"/><rect x="17" y="20" width="1" height="1" fill="rgb(186,143,52)"/><rect x="18" y="20" width="4" height="1" fill="rgb(189,152,69)"/><rect x="22" y="20" width="1" height="1" fill="rgb(43,43,43)"/><rect x="23" y="20" width="3" height="1" fill="rgb(181,101,29)"/><rect x="26" y="20" width="4" height="1" fill="rgb(43,11,51)"/><rect x="30" y="20" width="1" height="1" fill="rgb(55,21,49)"/><rect x="31" y="20" width="1" height="1" fill="rgb(181,101,29)"/><rect x="32" y="20" width="2" height="1" fill="rgb(100,87,36)"/><rect x="34" y="20" width="5" height="1" fill="rgb(157,130,44)"/><rect x="39" y="20" width="1" height="1" fill="rgb(189,152,69)"/><rect x="40" y="20" width="2" height="1" fill="rgb(42,42,42)"/><rect x="6" y="21" width="1" height="1" fill="rgb(42,42,42)"/><rect x="7" y="21" width="4" height="1" fill="rgb(187,151,69)"/><rect x="11" y="21" width="2" height="1" fill="rgb(184,142,51)"/><rect x="13" y="21" width="1" height="1" fill="rgb(186,150,66)"/><rect x="14" y="21" width="9" height="1" fill="rgb(187,151,69)"/><rect x="23" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="25" y="21" width="4" height="1" fill="rgb(181,101,29)"/><rect x="29" y="21" width="1" height="1" fill="rgb(57,49,41)"/><rect x="30" y="21" width="2" height="1" fill="rgb(43,43,43)"/><rect x="32" y="21" width="1" height="1" fill="rgb(166,136,68)"/><rect x="33" y="21" width="2" height="1" fill="rgb(187,151,69)"/><rect x="35" y="21" width="1" height="1" fill="rgb(184,142,51)"/><rect x="36" y="21" width="4" height="1" fill="rgb(187,151,69)"/><rect x="40" y="21" width="1" height="1" fill="rgb(99,86,55)"/><rect x="41" y="21" width="1" height="1" fill="rgb(42,42,42)"/><rect x="6" y="22" width="1" height="1" fill="rgb(47,48,47)"/><rect x="7" y="22" width="1" height="1" fill="rgb(68,69,66)"/><rect x="8" y="22" width="1" height="1" fill="rgb(161,139,85)"/><rect x="9" y="22" width="3" height="1" fill="rgb(213,177,92)"/><rect x="12" y="22" width="1" height="1" fill="rgb(189,147,55)"/><rect x="13" y="22" width="11" height="1" fill="rgb(213,177,92)"/><rect x="24" y="22" width="1" height="1" fill="rgb(87,77,53)"/><rect x="25" y="22" width="5" height="1" fill="rgb(43,43,43)"/><rect x="30" y="22" width="5" height="1" fill="rgb(213,177,92)"/><rect x="35" y="22" width="1" height="1" fill="rgb(189,147,55)"/><rect x="36" y="22" width="3" height="1" fill="rgb(213,177,92)"/><rect x="39" y="22" width="1" height="1" fill="rgb(88,85,69)"/><rect x="40" y="22" width="1" height="1" fill="rgb(68,69,66)"/><rect x="41" y="22" width="1" height="1" fill="rgb(47,48,47)"/><rect x="6" y="23" width="1" height="1" fill="rgb(47,48,47)"/><rect x="7" y="23" width="1" height="1" fill="rgb(226,238,215)"/><rect x="8" y="23" width="2" height="1" fill="rgb(68,69,66)"/><rect x="10" y="23" width="1" height="1" fill="rgb(72,73,68)"/><rect x="11" y="23" width="26" height="1" fill="rgb(213,177,92)"/><rect x="37" y="23" width="3" height="1" fill="rgb(68,69,66)"/><rect x="40" y="23" width="1" height="1" fill="rgb(101,105,97)"/><rect x="41" y="23" width="1" height="1" fill="rgb(47,48,47)"/><rect x="6" y="24" width="1" height="1" fill="rgb(47,48,47)"/><rect x="7" y="24" width="1" height="1" fill="rgb(69,71,68)"/><rect x="8" y="24" width="1" height="1" fill="rgb(226,238,215)"/><rect x="9" y="24" width="1" height="1" fill="rgb(225,236,215)"/><rect x="10" y="24" width="4" height="1" fill="rgb(68,69,66)"/><rect x="14" y="24" width="1" height="1" fill="rgb(102,94,72)"/><rect x="15" y="24" width="18" height="1" fill="rgb(213,177,92)"/><rect x="33" y="24" width="1" height="1" fill="rgb(76,76,71)"/><rect x="34" y="24" width="4" height="1" fill="rgb(68,69,66)"/><rect x="38" y="24" width="1" height="1" fill="rgb(228,238,217)"/><rect x="39" y="24" width="1" height="1" fill="rgb(226,238,215)"/><rect x="40" y="24" width="1" height="1" fill="rgb(47,48,47)"/><rect x="41" y="24" width="1" height="1" fill="rgb(57,54,47)"/><rect x="6" y="25" width="1" height="1" fill="rgb(121,131,112)"/><rect x="7" y="25" width="1" height="1" fill="rgb(47,48,47)"/><rect x="8" y="25" width="1" height="1" fill="rgb(226,238,215)"/><rect x="9" y="25" width="4" height="1" fill="rgb(228,238,217)"/><rect x="13" y="25" width="1" height="1" fill="rgb(164,170,156)"/><rect x="14" y="25" width="20" height="1" fill="rgb(68,69,66)"/><rect x="34" y="25" width="1" height="1" fill="rgb(189,197,180)"/><rect x="35" y="25" width="5" height="1" fill="rgb(228,238,217)"/><rect x="40" y="25" width="1" height="1" fill="rgb(42,42,42)"/><rect x="7" y="26" width="1" height="1" fill="rgb(47,48,47)"/><rect x="8" y="26" width="1" height="1" fill="rgb(226,238,215)"/><rect x="9" y="26" width="14" height="1" fill="rgb(228,238,217)"/><rect x="23" y="26" width="1" height="1" fill="rgb(204,213,193)"/><rect x="24" y="26" width="1" height="1" fill="rgb(214,223,203)"/><rect x="25" y="26" width="15" height="1" fill="rgb(228,238,217)"/><rect x="40" y="26" width="1" height="1" fill="rgb(42,42,42)"/><rect x="7" y="27" width="1" height="1" fill="rgb(47,48,47)"/><rect x="8" y="27" width="1" height="1" fill="rgb(226,236,215)"/><rect x="9" y="27" width="30" height="1" fill="rgb(228,238,217)"/><rect x="39" y="27" width="1" height="1" fill="rgb(58,59,57)"/><rect x="40" y="27" width="1" height="1" fill="rgb(42,42,42)"/><rect x="8" y="28" width="1" height="1" fill="rgb(42,42,42)"/><rect x="9" y="28" width="30" height="1" fill="rgb(228,238,217)"/><rect x="39" y="28" width="1" height="1" fill="rgb(42,42,42)"/><rect x="8" y="29" width="1" height="1" fill="rgb(42,42,42)"/><rect x="9" y="29" width="1" height="1" fill="rgb(137,141,131)"/><rect x="10" y="29" width="28" height="1" fill="rgb(228,238,217)"/><rect x="38" y="29" width="2" height="1" fill="rgb(42,42,42)"/><rect x="9" y="30" width="1" height="1" fill="rgb(42,42,42)"/><rect x="10" y="30" width="28" height="1" fill="rgb(228,238,217)"/><rect x="38" y="30" width="1" height="1" fill="rgb(42,42,42)"/><rect x="10" y="31" width="1" height="1" fill="rgb(42,42,42)"/><rect x="11" y="31" width="26" height="1" fill="rgb(228,238,217)"/><rect x="37" y="31" width="1" height="1" fill="rgb(42,42,42)"/><rect x="11" y="32" width="1" height="1" fill="rgb(42,42,42)"/><rect x="12" y="32" width="1" height="1" fill="rgb(184,192,175)"/><rect x="13" y="32" width="22" height="1" fill="rgb(228,238,217)"/><rect x="35" y="32" width="1" height="1" fill="rgb(58,59,57)"/><rect x="36" y="32" width="1" height="1" fill="rgb(42,42,42)"/><rect x="12" y="33" width="2" height="1" fill="rgb(42,42,42)"/><rect x="14" y="33" width="20" height="1" fill="rgb(228,238,217)"/><rect x="34" y="33" width="2" height="1" fill="rgb(42,42,42)"/><rect x="13" y="34" width="1" height="1" fill="rgb(41,41,41)"/><rect x="14" y="34" width="2" height="1" fill="rgb(42,42,42)"/><rect x="16" y="34" width="1" height="1" fill="rgb(141,146,135)"/><rect x="17" y="34" width="14" height="1" fill="rgb(228,238,217)"/><rect x="31" y="34" width="1" height="1" fill="rgb(73,75,72)"/><rect x="32" y="34" width="2" height="1" fill="rgb(42,42,42)"/><rect x="16" y="35" width="4" height="1" fill="rgb(42,42,42)"/><rect x="20" y="35" width="1" height="1" fill="rgb(66,68,65)"/><rect x="21" y="35" width="6" height="1" fill="rgb(228,238,217)"/><rect x="27" y="35" width="1" height="1" fill="rgb(44,45,44)"/><rect x="28" y="35" width="4" height="1" fill="rgb(42,42,42)"/><rect x="20" y="36" width="8" height="1" fill="rgb(42,42,42)"/></svg>`
};

const MONSTRUOS = {
  pigeon: {
    id: "pigeon",
    nombre: "Pigeon",
    tipo: "volador",
    hpMax: 115,
    ataque: 22,
    defensa: 18,
    velocidad: 8,
    claseCss: "tipo-volador",
    descripcion: "Una paloma tan gordita que deja huella en el cemento. Vive de migas de pan y de drama.",
    fraseVictoria: "Prrru-pruuu… (traducción: los débiles reposan en la chicken-fritta)",
    fraseDerrota: "Pigeon se cae redondito del atardecer… plaf.",
    ataques: [
      { nombre: "Picotazo Gordo", potencia: 24, clase: "atk-normal", tipo: "normal", texto: "embiste con todo el peso de su cuerpo redondo" },
      { nombre: "Ala Borrachona", potencia: 18, clase: "atk-agua", tipo: "normal", texto: "suelta un ala infame que huele a chicharrón" },
      { nombre: "Migas de Pan", cura: 34, clase: "atk-planta", tipo: "normal", texto: "revuelca el buche y encuentra migas misteriosas" },
      { nombre: "BOMBA DE PICHÍ", potencia: 40, clase: "atk-secreto", tipo: "volador", texto: "suelta un misil blanco densísimo del buche", especial: true }
    ]
  },
  nopal: {
    id: "nopal",
    nombre: "Nopal",
    tipo: "planta",
    hpMax: 105,
    ataque: 18,
    defensa: 22,
    velocidad: 10,
    claseCss: "tipo-planta",
    descripcion: "Un nopal que se maquilla con lápiz labial. Vegano, pívete y no le tiembla el pulso.",
    fraseVictoria: "Besitos 💋 (traducción: savia riches, savia riches)",
    fraseDerrota: "Alguien peló a Nopal… y lo convirtió en jugo verde 🥤",
    ataques: [
      { nombre: "Lluvia de Púas", potencia: 20, clase: "atk-planta", tipo: "planta", texto: "suelta una andanada de púas voladoras" },
      { nombre: "Nopalazo", potencia: 25, clase: "atk-normal", tipo: "normal", texto: "suelta un chicote con la penca entera" },
      { nombre: "Pedicure Secreto", cura: 36, clase: "atk-agua", tipo: "normal", texto: "se riega con agua Bendita de Oxapampa y se recupera" },
      { nombre: "Lápiz Labial ETERNO", potencia: 22, drena: 22, clase: "atk-secreto", tipo: "planta", texto: "suelta un beso eterno labial que drena tu espíritu", especial: true }
    ]
  },
  machete: {
    id: "machete",
    nombre: "Machete Oxidado",
    tipo: "metal",
    hpMax: 90,
    ataque: 30,
    defensa: 12,
    velocidad: 18,
    claseCss: "tipo-metal",
    descripcion: "Un machete herrumbroso con brazos de aura gaseosa. Baja del techo a las 3 AM sin permiso.",
    fraseVictoria: "SHIIIING… (traducción: la herrumbre vence)",
    fraseDerrota: "Un mago lo sacó de su asueto y lo obligó a descansar 🫠",
    ataques: [
      { nombre: "Tajo Oxidado", potencia: 30, clase: "atk-normal", tipo: "normal", veneno: true, texto: "suelta un tajo oxidado que podría causar tétanos" },
      { nombre: "Puño de Aura", potencia: 22, clase: "atk-fantasma", tipo: "normal", texto: "su brazo de gas entra por la puerta y saluda a la cara" },
      { nombre: "Puliendos", cura: 26, clase: "atk-electrico", tipo: "normal", texto: "se limpia con Critical Lime y recupera filo vital" },
      { nombre: "PERCUTIR TODO", potencia: 46, clase: "atk-secreto", tipo: "metal", texto: "su aura inhala alv y suelta un tajo apocalíptico", especial: true }
    ]
  },
  banana: {
    id: "banana",
    nombre: "Banana Negra",
    tipo: "veneno",
    hpMax: 100,
    ataque: 20,
    defensa: 15,
    velocidad: 15,
    claseCss: "tipo-veneno",
    descripcion: "Una banana tan negra que la oscuridad le saca fotos. Nadie sabe dónde está el tallo ni la punta.",
    fraseVictoria: "La banana negra siempre llega… de madrugada 🌑",
    fraseDerrota: "La pelaron al mediodía… no sobrevivió a la luz 🍌",
    ataques: [
      { nombre: "Latigazo Blandito", potencia: 20, clase: "atk-normal", tipo: "normal", texto: "suelta un chicote suave de banana muy madura" },
      { nombre: "Mancha Infame", potencia: 22, clase: "atk-veneno", tipo: "veneno", veneno: true, texto: "muerde con una mancha negra y posibles daños colaterales" },
      { nombre: "Aguacate Prestado", cura: 30, clase: "atk-planta", tipo: "normal", texto: "roba un aguacate ajeno y recupera vitalidad" },
      { nombre: "NOCHE DE BANANA", potencia: 42, clase: "atk-secreto", tipo: "veneno", texto: "apaga las luces y golpea desde la oscuridad", especial: true }
    ]
  },
  incapie: {
    id: "incapie",
    nombre: "Incapie",
    tipo: "lucha",
    hpMax: 95,
    ataque: 26,
    defensa: 13,
    velocidad: 22,
    claseCss: "tipo-lucha",
    descripcion: "Cuerpo chiquito, pies GIGANTES. Calcula la vida en pasos y no le temblas: ni a él.",
    fraseVictoria: "¡Le metí la 42 del 45! (traducción: el futsol es una ciencia)",
    fraseDerrota: "Se le cargaron los cordones… y se atoró",
    ataques: [
      { nombre: "Patadón de Gigante", potencia: 26, clase: "atk-normal", tipo: "normal", texto: "eleva su pie del 45 y lo suelta con todo y moral" },
      { nombre: "Pisotón Aplasta-Óxido", potencia: 24, clase: "atk-lucha", tipo: "lucha", texto: "aplasta con su pieón cualquier resto de herrumbre" },
      { nombre: "Tenis Nuevos", cura: 28, clase: "atk-agua", tipo: "normal", texto: "se compra tenis relucientes y recupera la moral" },
      { nombre: "PATADA DE 40 METROS", potencia: 44, clase: "atk-secreto", tipo: "lucha", texto: "se amarra los cordones y suelta una patada que entra por la ventana", especial: true }
    ]
  },
  jellyfit: {
    id: "jellyfit",
    nombre: "Jelly Fit",
    tipo: "agua",
    hpMax: 110,
    ataque: 16,
    defensa: 20,
    velocidad: 12,
    claseCss: "tipo-agua",
    descripcion: "Una nube cuajada con dos patitas. Nadie ha visto el cuerpo: solo pies que salen de la niebla. Deporte acuático oficial.",
    fraseVictoria: "Chhh… (traducción: la nube siempre gana la regadera)",
    fraseDerrota: "Se evaporó de la vergüenza… volvió en forma de lluvia 🌧️",
    ataques: [
      { nombre: "Gotines Cuajados", potencia: 21, clase: "atk-agua", tipo: "agua", texto: "suelta chorritos espesos de nube gelatina" },
      { nombre: "Bofetón Húmedo", potencia: 23, clase: "atk-normal", tipo: "normal", texto: "suelta una cachetada húmeda que retumba" },
      { nombre: "Recarga de Nube", cura: 32, clase: "atk-planta", tipo: "normal", texto: "se recarga en la lluvia suspirando y vuelve a la carga" },
      { nombre: "TSUNAMI DE JELLY", potencia: 45, clase: "atk-secreto", tipo: "agua", texto: "infla su nube hasta reventar y bota una ola gelatinosa", especial: true }
    ]
  },
  mascuevos: {
    id: "mascuevos",
    nombre: "Masca Huevos",
    tipo: "normal",
    hpMax: 100,
    ataque: 18,
    defensa: 18,
    velocidad: 14,
    claseCss: "tipo-normal",
    descripcion: "Un huevo ovalado con marcas de mordida. No se sabe si escapa de las bocas o las visita voluntariamente.",
    fraseVictoria: "Chuc-chuc… (traducción: los dientes ajenos son mi spa)",
    fraseDerrota: "Lo mascaron de verdad esta vez… terminó en pan con huevo 🍞",
    ataques: [
      { nombre: "Mordisco Tímido", potencia: 20, clase: "atk-normal", tipo: "normal", texto: "suelta un mordisquito que ni él se cree" },
      { nombre: "Cascarazo", potencia: 24, clase: "atk-normal", tipo: "normal", texto: "suelta un cabezazo de cáscara dura" },
      { nombre: "Yema Ardiente", potencia: 22, clase: "atk-fuego", tipo: "fuego", texto: "eyecta yema hirviendo a presión" },
      { nombre: "MASCADA REGENERADORA", cura: 46, clase: "atk-secreto", tipo: "normal", texto: "se mete en la boca rival, se hace mascar contea y sale diputado y renovado", especial: true }
    ]
  },
  fantacaldo: {
    id: "fantacaldo",
    nombre: "Fantacaldo",
    tipo: "fantasma",
    hpMax: 105,
    ataque: 20,
    defensa: 14,
    velocidad: 16,
    claseCss: "tipo-fantasma",
    descripcion: "Caldo de pollo que no se dejó enfriar. Su alma vive en la pata y si le tomas la temperatura, se te apaga el termómetro.",
    fraseVictoria: "Chup-chup… (traducción: los vivos también se pueden comer)",
    fraseDerrota: "Se le cargó la sopa… y quedó en simple agua de pollo 😱",
    ataques: [
      { nombre: "Pozolera Fantasmal", potencia: 21, clase: "atk-fantasma", tipo: "fantasma", texto: "suelta una oleada de caldo que atraviesa la cáscara" },
      { nombre: "Mordisco del Ancestro", potencia: 23, clase: "atk-normal", tipo: "normal", texto: "la pata muerde por su propia cuenta y con resentimiento" },
      { nombre: "Recalentadito", cura: 30, clase: "atk-electrico", tipo: "normal", texto: "se recalienta en el comal cósmico y vuelve más espeso" },
      { nombre: "SOPA DEL MÁS ALLÁ", potencia: 47, clase: "atk-secreto", tipo: "fantasma", texto: "sirve un tazón del más allá que asusta hasta al muerto", especial: true }
    ]
  },
  valla: {
    id: "valla",
    nombre: "Valla Dolid",
    tipo: "siniestro",
    hpMax: 90,
    ataque: 24,
    defensa: 14,
    velocidad: 16,
    claseCss: "tipo-siniestro",
    descripcion: "Un duende lector de mangas, tan flacucho que se esconde detras de su tomo. Sus lentes ya vieron tu derrota.",
    fraseVictoria: "Te lo predijo el tomo 43... *ajusta lentes*",
    fraseDerrota: "Doblaste la esquina de mi manga... esto es imperdonable.",
    ataques: [
      { nombre: "Golpe de Tomo", potencia: 20, clase: "atk-siniestro", tipo: "siniestro", texto: "te azota con el tomo 43 a velocidad de lectura" },
      { nombre: "Leer en Silencio", cura: 30, clase: "atk-agua", tipo: "normal", texto: "se mete tras su manga y lee el capitulo final para curarse" },
      { nombre: "Spoiler Final", potencia: 34, clase: "atk-secreto", tipo: "siniestro", texto: "te cuenta el final de tu serie favorita sin piedad", especial: true }
    ]
  }
};

const TABLA_TIPOS = {
  normal: { metal: 0.5, fantasma: 0 },
  fuego: { planta: 2, metal: 0.5, fuego: 0.5 },
  agua: { agua: 0.5, planta: 0.5 },
  planta: { agua: 2, planta: 0.5, veneno: 0.5, volador: 0.5, metal: 0.5 },
  volador: { planta: 2, lucha: 2, metal: 0.5 },
  veneno: { planta: 2, veneno: 0.5, metal: 0 },
  lucha: { normal: 2, metal: 2, veneno: 0.5, volador: 0.5, fantasma: 0, siniestro: 2 },
  fantasma: { fantasma: 2, normal: 0 },
  metal: { agua: 0.5, metal: 0.5 },
  siniestro: { fantasma: 2, siniestro: 0.5, lucha: 0.5 }
};

function multiplicadorTipo(tipoAtaque, tipoDefensor) {
  return (TABLA_TIPOS[tipoAtaque] || {})[tipoDefensor] ?? 1;
}

const inicioEfectivoMensaje = {
  normal: "¡Un golpe directo y torpe! ¡Es superficaz!",
  volador: "¡Las alas pican donde más duele! ¡Es superficaz!",
  planta: "¡Las raíces beben el agua enemiga! ¡Es superficaz!",
  veneno: "¡El tóxico derrite lo verde! ¡Es superficaz!",
  lucha: "¡El pie del 45 reventó todo lo duro! ¡Es superficaz!",
  fantasma: "¡El caldo pose el alma! ¡Es superficaz!"
};
const pocoEfectivoMensaje = "¡No fue muy eficaz… estuvo chafa!";
const inmuneMensaje = "¡No le afecta NADA! ¡Inmune total!";

const $ = (sel) => document.querySelector(sel);
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

function vibrar(patron) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try { navigator.vibrate(patron); } catch (e) {}
  }
}

function activarTactil() {
  const sel = ".tarjeta, .btn-ataque, .btn-grande";
  document.addEventListener("touchstart", (e) => {
    const t = e.target.closest(sel);
    if (t) t.classList.add("tocado");
    vibrar(12);
  }, { passive: true });
  ["touchend", "touchcancel"].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      const t = e.target.closest ? e.target.closest(sel) : null;
      if (t) t.classList.remove("tocado");
    }, { passive: true });
  });
}

const estado = {
  jugador: null,
  rival: null,
  turnoBloqueado: false,
  terminator: false,
  victorias: 0,
  pendientes: [],
  equipo: {},
  activo: null,
  zonas: [],
  zonaActiva: null,
  salvaje: false,
  posJugador: { x: 1, y: 3 },
  dir: "abajo",
  paso: 0,
  modoSeleccion: "cadena",
  monedas: 60,
  bonusCaptura: 0,
  mochila: { pocion: 1, zapato: 0, caramelo: 0, superpocion: 0, superzapato: 0 },
  objetos: [],
  npcLinea: {},
  area: 1,
  jefatura: false,
  medallaMigra: false,
  medallaTormenta: false,
  vencidos: {},
  jefeNPC: null,
  jefeGym: null,
  premioNPC: 0,
  guardado: {}
};

const MAPA_COLS = 20;
const MAPA_FILAS = 10;
const PUEBLO = { x0: 0, y0: 0, w: 10, h: 9 };
const ANCHO_PISO = {
  1: [12, 10, 13, 12, 10, 11, 11, 13, 10, 12],
  3: [12, 10, 13, 12, 10, 11, 11, 13, 10, 12],
  5: [12, 10, 13, 12, 11, 10, 11, 13, 10, 12]
};
function anchoPisoFila(y) {
  const filas = ANCHO_PISO[estado.area];
  return filas ? filas[y] || 0 : 0;
}
function anchoPueblo() {
  return estado.area === 1 || estado.area === 3 || estado.area === 5 ? PUEBLO.w : 0;
}
const PRADO = new Set();
[[13, 19, 3, 6]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) PRADO.add(x + "," + y);
});
const CAMINOS1 = new Set();
[[10, 19, 0, 2], [10, 12, 3, 6], [10, 19, 7, 9]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINOS1.add(x + "," + y);
});
const CAMINOS3 = new Set();
[[10, 19, 0, 2], [10, 12, 3, 6], [10, 19, 7, 9]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINOS3.add(x + "," + y);
});
const CAMINOS5 = new Set();
[[10, 19, 0, 2], [10, 19, 4, 6], [10, 19, 7, 9]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINOS5.add(x + "," + y);
});
const CAMINOS_TOWN = { 1: CAMINOS1, 3: CAMINOS3, 5: CAMINOS5 };
const LETREROS = {
  1: {
    "10,1": "🪧 'CAMINO DEL NORTE — ruta tranquila hacia PUEBLO MACHACA.'",
    "10,4": "🪧 'PRADO ALTO: atajo del centro. Hierba alta, pokememes valientes.'",
    "10,8": "🪧 'CAMINO DEL SUR — ruta tranquila hacia PUEBLO MACHACA.'"
  },
  3: {
    "10,1": "🪧 'CAMINO DEL NORTE — vuelta tranquila a PUEBLO BIGATO.'",
    "10,4": "🪧 'PRADO DEL ESTE y, más allá, la RUTA BRAVA 🪨.'",
    "10,8": "🪧 'CAMINO DEL SUR — vuelta tranquila a PUEBLO BIGATO.'"
  },
  4: {
    "10,5": "🪧 'RUTA BRAVA: tierra, rocas y montañeros. Al este, PUEBLO BRAVO.'",
    "12,0": "🪧 'Mirador del norte: algo brilla al final del camino.'",
    "12,9": "🪧 'Camino del sur: silencio… y tesoros.'"
  },
  5: {
    "10,1": "🪧 'CAMINO DEL NORTE: acaba en algo brillante.'",
    "10,5": "🪧 'PUEBLO BRAVO — fin del mundo conocido. ¡Por ahora!'",
    "10,8": "🪧 'CAMINO DEL SUR: aquí ronda el CAZADOR BRAVO.'"
  }
};
const GEO_BRAVA = construirColumnas([
  { x: 0, arena: [0, 9] },
  { x: 1, arena: [0, 9] },
  { x: 2, arena: [3, 5], prado: [[6, 8]] },
  { x: 3, arena: [3, 5], prado: [[6, 8]] },
  { x: 4, arena: [3, 5], prado: [[6, 8]] },
  { x: 5, arena: [2, 4], prado: [[5, 8]] },
  { x: 6, arena: [2, 4], prado: [[5, 8]] },
  { x: 7, arena: [2, 4], prado: [[5, 8]] },
  { x: 8, arena: [4, 6], prado: [[1, 3]] },
  { x: 9, arena: [4, 6], prado: [[1, 3]] },
  { x: 10, arena: [4, 6], prado: [[1, 3]] },
  { x: 11, arena: [5, 7], prado: [[1, 4]] },
  { x: 12, arena: [5, 7], prado: [[1, 4]] },
  { x: 13, arena: [5, 7], prado: [[1, 4]] },
  { x: 14, arena: [3, 5], prado: [[6, 9]] },
  { x: 15, arena: [3, 5], prado: [[6, 9]] },
  { x: 16, arena: [3, 5], prado: [[6, 9]] },
  { x: 17, arena: [4, 6] },
  { x: 18, arena: [4, 6] },
  { x: 19, arena: [4, 6] }
]);
const CAMINO4 = GEO_BRAVA.arena;
const PRADO4 = GEO_BRAVA.prado;
const ROCA4 = GEO_BRAVA.bosque;
const CAMINO4N = new Set();
[[10, 19, 0, 1]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINO4N.add(x + "," + y);
});
const CAMINO4S = new Set();
[[10, 19, 8, 9]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINO4S.add(x + "," + y);
});
const RUTA4 = new Set([...CAMINO4, ...PRADO4, ...CAMINO4N, ...CAMINO4S]);
function construirColumnas(cols) {
  const capas = { agua: new Set(), arena: new Set(), prado: new Set(), bosque: new Set() };
  cols.forEach((col) => {
    const x = col.x;
    for (let y = 0; y < MAPA_FILAS; y++) {
      const enAgua = col.agua && y >= col.agua[0] && y <= col.agua[1];
      const enArena = col.arena && y >= col.arena[0] && y <= col.arena[1];
      const enPrado = col.prado && col.prado.some(([a, b]) => y >= a && y <= b);
      if (enAgua) capas.agua.add(x + "," + y);
      else if (enArena) capas.arena.add(x + "," + y);
      else if (enPrado) capas.prado.add(x + "," + y);
      else capas.bosque.add(x + "," + y);
    }
  });
  return capas;
}
const NOMBRES_AREA = { 1: "RUTA BIGATO", 3: "PUEBLO MACHACA", 4: "RUTA BRAVA", 5: "PUEBLO BRAVO" };
const EDIFICIOS = [
  { area: 1, tipo: "tienda", x: 2, y: 1, w: 3, h: 2, puerta: { x: 3, y: 2 } },
  { area: 1, tipo: "casa", x: 7, y: 1, w: 2, h: 2, puerta: { x: 8, y: 2 } },
  { area: 1, tipo: "centro", x: 2, y: 5, w: 2, h: 2, puerta: { x: 3, y: 6 } },
  { area: 3, tipo: "gimnasio", x: 5, y: 2, w: 4, h: 3, puerta: { x: 7, y: 4 } },
  { area: 3, tipo: "casa", x: 2, y: 2, w: 2, h: 2, puerta: { x: 3, y: 3 } },
  { area: 5, tipo: "gimnasio", x: 5, y: 2, w: 4, h: 3, puerta: { x: 7, y: 4 } },
  { area: 5, tipo: "tienda", x: 1, y: 5, w: 3, h: 2, puerta: { x: 2, y: 6 } },
  { area: 5, tipo: "centro", x: 7, y: 5, w: 2, h: 2, puerta: { x: 8, y: 6 } }
];
const NPCS = [
  { area: 1, x: 6, y: 4, cara: "🧝", nombre: "Profe Ratón", pixel: { pelo: "#c8c8c8", piel: "#e8b98a", camisa: "#f0ede4", pantalon: "#6b7280" }, lineas: [
    "¡Hola! Bienvenido a PUEBLO BIGATO.",
    "En el PRADO ALTO del este se esconden pokememes salvajes: todos los arbustos estan juntos en una sola mancha de hierba alta.",
    "Verás DÓNDE están (casillas oscuras juntas), pero NO CUÁL te saltará. ¡Sorpresa!"
  ]},
  { area: 1, x: 8, y: 6, cara: "👦", nombre: "Niño Turbo", pixel: { pelo: "#3d2b1f", piel: "#e8b98a", camisa: "#e5484d", pantalon: "#3b4a63" }, lineas: [
    "¡Yo ya capturé uno! Primero le bajas la vida.",
    "Con HP en rojo, el Zapato Poké ⚽ atrapa 75% de las veces.",
    "Y con un Zapato Dorado 👟 de la tienda, +20% extra."
  ]},
  { area: 1, x: 5, y: 7, cara: "👵", nombre: "Abuela Katia", pixel: { pelo: "#e8e8e8", piel: "#e8c39a", camisa: "#8e6bb5", pantalon: "#55516b" }, lineas: [
    "Escúchame, niño: en la 🏪 TIENDA se compra con monedas 💰.",
    "Ganas monedas derrotando o capturando pokememes.",
    "La 🏥 CASA ROJA es el Centro Pokememe: entra y cura a tu equipo gratis."
  ]},
  { area: 1, x: 3, y: 8, cara: "🏃", nombre: "Corredor Novato", pixel: { pelo: "#c98a3d", piel: "#f0c9a0", camisa: "#5cb85c", pantalon: "#d9d3c0" }, lineas: [
    "Cada victoria da PX y tus pokememes SUBEN DE NIVEL.",
    "Por nivel: +8 HP, +2 ATK, +2 DEF, +1 VEL.",
    "Toca a un miembro del equipo para que sea el activo: ¡tu personaje llevará su cabeza!"
  ]},
  { area: 3, x: 8, y: 6, cara: "👨🏾", nombre: "LÍDER MIGRA", jefe: true, medalla: "medallaMigra", medallaNombre: "MEDALLA BIGATA", premioMedalla: 200, equipo: [["incapie", 9], ["machete", 10]], pixel: { gorra: "#7b5cd6", piel: "#7a4a22", camisa: "#2f2a45", pantalon: "#1c1c2a" }, lineas: [
    "Soy MIGRA, líder del gimnasio de PUEBLO MACHACA.",
    "Mi equipo es puro acero y patadas de gigante.",
    "Si me ganas te doy la MEDALLA BIGATA 🏅. ¡A PELEAR!"
  ]},
  { area: 3, x: 1, y: 6, cara: "🧕🏽", nombre: "Doña Marta", pixel: { pelo: "#2b2b2b", piel: "#c98a5a", camisa: "#e58fb1", pantalon: "#6b5540" }, lineas: [
    "PUEBLO MACHACA les da la bienvenida a los valientes.",
    "Nadie le gana a Migra: tiene un Incapie Nv. 9 y un Machete Nv. 10.",
    "Si te falta vida, el pasto del este tiene objetos tirados."
  ]},
  { area: 3, x: 4, y: 8, cara: "🧒🏽", nombre: "Novato Chino", pixel: { gorra: "#f2c531", piel: "#c98a5a", camisa: "#3b82c4", pantalon: "#4a5a3a" }, lineas: [
    "En el PRADO ALTO la hierba esconde pokememes cada vez más fuertes.",
    "Yo entré caminando y salí corriendo.",
    "Cuando le ganes a Migra, ¡enséñame la medalla!"
  ]},
  { area: 1, x: 15, y: 1, cara: "🏃", nombre: "CORREDOR RURA", entrenador: true, premio: 50, pixel: { gorra: "#e5484d", piel: "#e8b98a", camisa: "#f2f4f8", pantalon: "#3b4a63" }, equipo: [["pigeon", 4], ["nopal", 4]], lineas: [
    "¡Entreno corriendo el CAMINO DEL NORTE!",
    "¡Ni el norte ni el sur me ganan!"
  ]},
  { area: 1, x: 14, y: 8, cara: "🚶", nombre: "PASEANTE BONGO", entrenador: true, premio: 60, pixel: { pelo: "#2b2b2b", piel: "#7a4a22", camisa: "#5cb85c", pantalon: "#6b5540" }, equipo: [["mascuevos", 5], ["pigeon", 4]], lineas: [
    "Paso el rato caminando el CAMINO DEL SUR.",
    "Mi Masca Huevos me sigue a todas partes."
  ]},
  { area: 3, x: 15, y: 1, cara: "🎒", nombre: "VIGIA MACHACA", entrenador: true, premio: 90, pixel: { gorra: "#3a76c4", piel: "#c98a5a", camisa: "#d9d3c0", pantalon: "#4a5a3a" }, equipo: [["fantacaldo", 8]], lineas: [
    "Vigilo el CAMINO DEL NORTE desde aquí.",
    "Mi Fantacaldo vigila contigo… ¡pelea!"
  ]},
  { area: 3, x: 16, y: 8, cara: "🧓", nombre: "DOÑA CAMPO", entrenador: true, premio: 100, pixel: { pelo: "#e8e8e8", piel: "#e8c39a", camisa: "#8e6bb5", pantalon: "#55516b" }, equipo: [["nopal", 8], ["banana", 8]], lineas: [
    "Yo cuido el CAMINO DEL SUR.",
    "Un Nopal y una Banana bien criados no pierden."
  ]},
  { area: 4, x: 3, y: 4, cara: "🧗", nombre: "MONTAÑERO PEDRO", entrenador: true, premio: 120, pixel: { gorra: "#c9622e", piel: "#c98a5a", camisa: "#8a5528", pantalon: "#4a5a3a" }, equipo: [["machete", 10], ["incapie", 10]], lineas: [
    "¡La RUTA BRAVA no perdona a los blandos!",
    "Mis Machete e Incapie aplanan caminos."
  ]},
  { area: 4, x: 9, y: 6, cara: "🤠", nombre: "VAQUERA ROSA", entrenador: true, premio: 130, pixel: { pelo: "#7a2e31", piel: "#e8b98a", camisa: "#b03e6e", pantalon: "#5a4632" }, equipo: [["mascuevos", 10], ["nopal", 11]], lineas: [
    "Mis Masca Huevos pastan entre las rocas.",
    "Ni un Nopal se me escapa en la hierba."
  ]},
  { area: 4, x: 12, y: 6, cara: "🧭", nombre: "BUSCADOR NIDO", entrenador: true, premio: 140, pixel: { gorra: "#3a76c4", piel: "#f0c9a0", camisa: "#d9d3c0", pantalon: "#3b4a63" }, equipo: [["banana", 11], ["fantacaldo", 11]], lineas: [
    "Busco objetos raros tirados por el camino.",
    "Una Banana y un Fantacaldo me cuidan la espalda."
  ]},
  { area: 4, x: 15, y: 4, cara: "🧗", nombre: "MONTAÑERA CIMA", entrenador: true, premio: 160, pixel: { pelo: "#2b2b2b", piel: "#7a4a22", camisa: "#4a7c3f", pantalon: "#3a3f47" }, equipo: [["valla", 12], ["pigeon", 11]], lineas: [
    "Desde la cima ya se ve PUEBLO BRAVO.",
    "Mi Valla Dolid y mi Pigeon llegaron aquí primero."
  ]},
  { area: 5, x: 8, y: 5, cara: "💨", nombre: "LÍDER TORMENTA", jefe: true, medalla: "medallaTormenta", medallaNombre: "MEDALLA TORMENTA", premioMedalla: 400, equipo: [["jellyfit", 12], ["machete", 13], ["valla", 13]], pixel: { gorra: "#2fa8a0", piel: "#e8b98a", camisa: "#2f6f5f", pantalon: "#22303c" }, lineas: [
    "Soy TORMENTA, líder del gimnasio de PUEBLO BRAVO.",
    "Mi equipo vuela con vientos de huracán: Jelly Fit, Machete y hasta una Valla Dolid.",
    "Si me ganas te doy la MEDALLA TORMENTA 🌪️. ¡A PELEAR!"
  ]},
  { area: 5, x: 3, y: 7, cara: "👩", nombre: "Doña Brisa", pixel: { pelo: "#6e4523", piel: "#c98a5a", camisa: "#e58fb1", pantalon: "#6b5540" }, lineas: [
    "PUEBLO BRAVO te recibe, campeón de MACHACA.",
    "La TIENDA de aquí vende Super Pociones 💊 y Super Zapatos 🥾: curan y atrapan el doble.",
    "Al este empieza la RUTA BRAVA: tierra, rocas y entrenadores de montaña. ¡Suerte!"
  ]},
  { area: 5, x: 9, y: 7, cara: "🧒", nombre: "Niño Vendaval", pixel: { pelo: "#3d2b1f", piel: "#c98a5a", camisa: "#3b82c4", pantalon: "#4a5a3a" }, lineas: [
    "TORMENTA tiene tres pokememes: Jelly Fit, Machete y una Valla Dolid bien molesta.",
    "Si te gana, el Centro Pokememe 🏥 de al lado cura gratis.",
    "¡Dicen que la MEDALLA TORMENTA vale el doble que la Bigata!"
  ]},
  { area: 5, x: 18, y: 1, cara: "🧗", nombre: "EXPLORADOR BRAVO", entrenador: true, premio: 180, pixel: { gorra: "#2fa8a0", piel: "#f0c9a0", camisa: "#4a7c3f", pantalon: "#3a3f47" }, equipo: [["valla", 13], ["jellyfit", 13]], lineas: [
    "Exploré los TRES caminos de todos los pueblos.",
    "El del norte de BRAVO acaba en algo brillante. ¡Pero primero yo!"
  ]},
  { area: 5, x: 18, y: 8, cara: "🏹", nombre: "CAZADOR BRAVO", entrenador: true, premio: 200, pixel: { pelo: "#5d4037", piel: "#c98a5a", camisa: "#8a5528", pantalon: "#3b4a63" }, equipo: [["machete", 14]], lineas: [
    "Cazo en el CAMINO DEL SUR.",
    "Mi Machete Nv. 14 no perdona a despistados."
  ]},
  { area: 5, x: 14, y: 5, cara: "🧕", nombre: "VIAJERA CANSADA", pixel: { pelo: "#2b2b2b", piel: "#e8b98a", camisa: "#e58fb1", pantalon: "#6b5540" }, lineas: [
    "Uf… ya caminé los TRES caminos de CADA pueblo.",
    "Cada pueblo tiene su camino del norte, del centro y del sur. ¡Con letreros y todo!",
    "Los caminos de tierra son tranquilos; los prados, no tanto."
  ]},
];
const OBJETO_ICONO = { pocion: "🧪", caramelo: "🍬", zapato: "👟", superpocion: "💊", superzapato: "🥾" };
const OBJETO_NOMBRE = { pocion: "Poción", caramelo: "Caramelo Raro", zapato: "Zapato Dorado", superpocion: "Super Poción", superzapato: "Super Zapato" };
const PRECIOS = { pocion: 30, zapato: 50, caramelo: 80, superpocion: 70, superzapato: 90 };

function mezclar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepararPendientes(miId) {
  estado.pendientes = mezclar(Object.keys(MONSTRUOS).filter((id) => id !== miId)).map((id) => instancia(id, 5));
}

function instancia(id, nivel = 5) {
  const base = MONSTRUOS[id];
  const n = nivel - 1;
  const hpMax = base.hpMax + n * 8;
  return {
    id,
    nombre: base.nombre,
    tipo: base.tipo,
    claseCss: base.claseCss,
    nivel,
    xp: 0,
    hpMax,
    hp: hpMax,
    ataque: base.ataque + n * 2,
    defensa: base.defensa + n * 2,
    velocidad: base.velocidad + n,
    ataqueMod: 1,
    defensaMod: 1,
    venenoTurnos: 0,
    cooldownEspecial: 0,
    ataques: base.ataques.map((a) => ({ ...a, usosEspecial: a.especial ? 1 : Infinity })),
    fraseVictoria: base.fraseVictoria,
    fraseDerrota: base.fraseDerrota
  };
}

function xpNecesaria(m) {
  return 20 + m.nivel * 10;
}

function ganarXP(m, xp) {
  m.xp += xp;
  while (m.xp >= xpNecesaria(m)) {
    m.xp -= xpNecesaria(m);
    m.nivel++;
    m.hpMax += 8;
    m.ataque += 2;
    m.defensa += 2;
    m.velocidad += 1;
    m.hp = Math.min(m.hpMax, m.hp + 8);
    log(`⬆ ¡${m.nombre} subió al nivel ${m.nivel}! (+8 HP, +2 ATK, +2 DEF, +1 VEL)`, "curacion");
    sonar("nivel");
  }
}

function enemigoPosible(miId) {
  const ids = Object.keys(MONSTRUOS).filter((id) => id !== miId);
  return ids[Math.floor(Math.random() * ids.length)];
}

const PIXEL_URLS = {};
const PIXEL_CACHE = {};

function svgPixel(filas, paleta) {
  let rects = "";
  filas.forEach((fila, y) => {
    for (let x = 0; x < fila.length; x++) {
      const col = paleta[fila[x]];
      if (col) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${col}"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${filas[0].length} ${filas.length}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet">${rects}</svg>`;
}
function datosPixel(clave, filas, paleta) {
  if (!PIXEL_CACHE[clave]) PIXEL_CACHE[clave] = "data:image/svg+xml," + encodeURIComponent(svgPixel(filas, paleta));
  return PIXEL_CACHE[clave];
}
function fondoPixel(clave, filas, paleta) {
  return `url("${datosPixel(clave, filas, paleta)}")`;
}
function rasterizarPixel(svg, res) {
  try {
    if (typeof Image === "undefined") return null;
    const img = new Image();
    const svgFijo = svg.replace(/<svg([^>]*)>/, (m, attrs) => (/width=/.test(attrs) ? m : `<svg${attrs} width="100" height="100">`));
    return new Promise((terminar) => {
      img.onload = () => {
        try {
          const c1 = document.createElement("canvas");
          if (!c1.getContext) return terminar(null);
          c1.width = res;
          c1.height = res;
          const g1 = c1.getContext("2d");
          g1.imageSmoothingEnabled = false;
          g1.drawImage(img, 0, 0, res, res);
          const c2 = document.createElement("canvas");
          c2.width = res * 4;
          c2.height = res * 4;
          const g2 = c2.getContext("2d");
          g2.imageSmoothingEnabled = false;
          g2.drawImage(c1, 0, 0, c2.width, c2.height);
          terminar(c2.toDataURL());
        } catch (e) {
          terminar(null);
        }
      };
      img.onerror = () => terminar(null);
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgFijo);
    });
  } catch (e) {
    return null;
  }
}
function pintarPixel(el, clave, svg, res) {
  if (PIXEL_URLS[clave]) {
    el.innerHTML = `<img class="pixel-sprite" alt="" src="${PIXEL_URLS[clave]}">`;
    return;
  }
  el.innerHTML = svg;
  const promesa = rasterizarPixel(svg, res);
  if (promesa) promesa.then((url) => {
    if (!url) return;
    PIXEL_URLS[clave] = url;
    if (el.dataset.id === clave) el.innerHTML = `<img class="pixel-sprite" alt="" src="${url}">`;
  });
}
function insertarSprite(el, id) {
  el.dataset.id = id;
  pintarPixel(el, "monstruo:" + id, SPRITES[id], 48);
}
const JUGADORES = {
  abajo: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PP...",
"..KKK..KKK..",
"..KKK..KKK.."
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"..PPP..PP...",
".KKK...KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PPP..",
"..KKK...KKK.",
"............"
]],
  arriba: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PP...",
"..KKK..KKK..",
"..KKK..KKK.."
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"..PPP..PP...",
".KKK...KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PPP..",
"..KKK...KKK.",
"............"
]],
  der: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"...PPPPPP...",
"...PP.PP....",
"...PP.PP....",
"..KKK.KKK...",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"..PPPPPPP...",
"..PP...PP...",
".KKK....PP..",
"........KKK.",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"...PPPPPP...",
"...PP.PP....",
"...KKK.KK...",
".......KKK..",
"............"
]],
  izq: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPP...",
"....PP.PP...",
"....PP.PP...",
"...KKK.KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPPP..",
"...PP...PP..",
"..PP....KKK.",
".KKK........",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPP...",
"....PP.PP...",
"...KK.KKK...",
"..KKK.......",
"............"
]]
};

function spriteJugadorPixel(id, dir, frame) {
  const filas = JUGADORES[dir][frame];
  const interior = SPRITES[id].replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const p = paletaJugador();
  let cuerpo = "";
  filas.forEach((fila, y) => {
    for (let x = 0; x < fila.length; x++) {
      const col = p[fila[x]];
      if (col) cuerpo += `<rect x="${x * 4}" y="${y * 4}" width="4" height="4" fill="${col}"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" shape-rendering="crispEdges"><g transform="translate(7 0) scale(0.34)">${interior}</g>${cuerpo}</svg>`;
}
function insertarJugadorPixel(el, id, dir = "abajo", frame = 0) {
  el.dataset.id = "jugador:" + id + ":" + dir + ":" + frame;
  pintarPixel(el, "jugador:" + id + ":" + dir + ":" + frame, spriteJugadorPixel(id, dir, frame), 48);
}

const PIX_HIERBA = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGgGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGgGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_FLOR = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGFFGGGGGGgGGGG",
"GGGFYGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGFFGGG",
"GGGGGGGgGGGFYGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_A = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGgGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGgGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_B = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGgGGGGGGGGGG",
"GGGGGggGGGGGGGGG",
"GGGGGGgGGGGGGgGG",
"GGGGGGGGGGGGGgGG",
"GGGGGGGGGGGGGGGG",
"GGGGgGGGGGGGGGGG",
"GGGGgGGGGGGGGGGG",
"GGGGgGGGGGGGGGgG",
"GGGGGGGGGGGGGGgG",
"GgGGGGGGGGGGGGgG",
"GgGGGGGGGgGGGGGG",
"GGGGGGGGGggGGGGG",
"GGGGGGGGGGgGGGGG",
"GGGGGGGGGGGGGGGG"
];

const PIX_HIERBA_ALTA_A = [
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGgGGGGG",
"GGggGGGGGGggGGGG",
"GGGgGGGGGGGgGGGG",
"GGGGGGGGGGGGgGGG",
"GGGGGGgGGGGGGGGG",
"GGGGGGggGGGGGGGG",
"GGGGGGGgGGGGGgGG",
"GGGGGGGGGGGGGggG",
"GGgGGGGGGGGGGGgG",
"GGggGGGGGgGGGGGG",
"GGGgGGGGGggGGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGgGGGGGgGGG",
"GGGGGGggGGGGGGGG",
"GGGGGGGgGGGGGGGG"
];
const PIX_HIERBA_ALTA_B = [
"GGGGGGGGGGGGGGGG",
"GGGGGgGGGGGgGGGG",
"GGGGGggGGGGggGGG",
"GGGGGGgGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGgGGG",
"GGGGGGGGGGGGggGG",
"GGGGGGGgGGGGGgGG",
"GGGGGGGggGGGGGGG",
"GGGGGGGGGGgGGGGG",
"GGGGgGGGGGgGGGGG",
"GGGGggGGGGGGGGGG",
"GGgGGGgGGGGGGGGG",
"GGGgGGggGGGGGgGG",
"GGGGGGGgGGGGGggG",
"GGGGGGGGGGGGGGgG"
];

const PIX_TIERRA = [
"LLLLLLLLLLLLLLLL",
"TTTTTTTTTTTTTTTT",
"TTtTTTTTTTTTTTTT",
"TTTTTTTTTTTTTtTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTtTTTTTTTTT",
"TTTTTTddTTTTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTTTtTTTTTTT",
"TTTtTTTTTTTTTTTT",
"TTTTTTTTTTtTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTddTTTTTTTTTT",
"TTTTTTTTTTTTtTTT",
"TTTTTTTTTTTTTTTT"
];
const PIX_ROCA = [
"RRRRRRRRRRRRRRRR",
"RRllRRRRRRRRRRRR",
"RRlRRRRRRRRRllRR",
"RRRRRRRRRRRRRlRR",
"RRRRRRRRRRRRRRRR",
"RRRRllRRRRRRRRRR",
"RRRRRRrrrRRRRrRR",
"RRRRRRrrrRRRRRRR",
"RRRRRRrrrRRRRRRR",
"RRRRRRRRRRRrrrRR",
"RRRRRRRRRRRRrRRR",
"RRRrrRRRRRRRRRRR",
"RRRRrRRRRRRRRRRR",
"RRRRRRrrRRRRRRRR",
"RRRRRRRRRRRRRRRR",
"RRRRRRRRRRRRRRRR"
];
const PIX_PISO = [
"pppppppppppppppp",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPqPPPP",
"pPPPPPPPpPPPPPPP",
"pPPqPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pppppppppppppppp",
"pPPPPPPPpPPPPqPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPqPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP"
];
const PIX_MURO_LISO = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMmMMMMMMmMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mmmmmmmmmmmmmmmm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_MURO_VENTANA = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMVVVVVVVVMMMm",
"mMMMVwwWWWWVMMMm",
"mMMMVwWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mmmmVWWWWWWVmmmm",
"mMMMVWWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mMMMVVVVVVVVMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_MURO_SIMBOLO = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMmVVVVVVmMMMm",
"mMMMMVWWWWVMMMMm",
"mMMMMVWRRWVMMMMm",
"mMMMMVRRRRVMMMMm",
"mmmmmVRRRRVmmmmm",
"mMMMMVWRRWVMMMMm",
"mMMMMVWWWWVMMMMm",
"mMMMMVVVVVVMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_TOLDO = [
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"bbbbwwwwbbbbwwww",
"BBBBWWWWBBBBWWWW",
"BBBMWWWMBBBMWWWM",
"mmmmmmmmmmmmmmmm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_TECHO = [
"LLLLLLLLLLLLLLLL",
"LLLLLLLLLLLLLLLL",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"DDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDD"
];
const PIX_PUERTA = [
"DDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHKKKKKKKKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKWHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKKKKKKKKHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"LLLLLLLLLLLLLLLL",
"LLLLLLLLLLLLLLLL"
];
const PIX_PERSONA = [
"..HHHHHH....",
".HHHHHHHH...",
".HSSSSSSH...",
".SSKSSKSS...",
"..SSSSSS....",
"..CCCCCC....",
".CCCCCCCC...",
"SCCCCCCCCS..",
".CCCCCCCC...",
"..CCCCCCC...",
"..PPPPPPP...",
"..PPPPPPP...",
"..PP..PP....",
"..PP..PP....",
".KKK..KKK...",
".KKK..KKK..."
];
const PIX_LETRERO = [
  "TTTTTTTTTTTTTTTT",
  "TTtTTTTTTTTTTtTT",
  "TTTTTTTTTTTTTTTT",
  "TTDDDDDDDDDDDDTT",
  "TTDWWWWWWWWWWDTT",
  "TTDWddWWdddWWDTT",
  "TTDWWWWWWWWWWDTT",
  "TTDDDDDDDDDDDDTT",
  "TTTTTTDDTTTTTTTT",
  "TTTTTTDDTTTTTTTT",
  "TTTTTTDDTTTTTTTT",
  "TTTTTTDDTTTTTTTT",
  "TTTTTDDDDTTTTTTT",
  "TTTTTTTTTTTTTTTT",
  "TTTTTTTdTTTTTTTT",
  "TTTTTTTTTTTTTTTT"
];
const PIX_TIERRA_FLOR = [
  "LLLLLLLLLLLLLLLL",
  "TTTTTTTTTTTTTTTT",
  "TTTTTTTgTTTTTTTT",
  "TTTTTFFgTTTTTTTT",
  "TTTTTFYFFTTTTTTT",
  "TTTTTTTgTTTTTTTT",
  "TTTTTTTTTTTTTTTT",
  "TTTTTTTTTTTgTTTT",
  "TTTTTTTTTTTgTTTT",
  "TTTTTTTTTFFgTTTT",
  "TTTTTTTTTFYFFTTT",
  "TTTTTTTTTTTgTTTT",
  "TTTTTTTTTTTTTTTT",
  "TTTTddTTTTTTTTTT",
  "TTTTTTTTTTTTtTTT",
  "TTTTTTTTTTTTTTTT"
];
const PIX_PALETAS = {
  hierba: [{ G: "#7fbf5a", g: "#5e9c40", F: "#e5484d", Y: "#ffd93b" }, { G: "#86c663", g: "#65a548", F: "#e5484d", Y: "#ffd93b" }],
  hierbaOscura: [{ G: "#3c5a30", g: "#2c451f", F: "#7a2e31", Y: "#9c8530" }, { G: "#416130", g: "#304d24", F: "#7a2e31", Y: "#9c8530" }],
  camino: [{ T: "#b59a6a", t: "#a3885a", L: "#cbb287", d: "#8f7448" }, { T: "#b09565", t: "#9e8355", L: "#c6ad82", d: "#8a6f44" }],
  caminoOscuro: [{ T: "#5f5240", t: "#544837", L: "#6a5c48", d: "#483d2f" }, { T: "#655745", t: "#594d3c", L: "#70614d", d: "#4d4234" }],
  roca: [{ R: "#4a4f58", r: "#33373d", l: "#5c626c" }, { R: "#50555e", r: "#393d45", l: "#626872" }],
  piso: [{ P: "#e3d9b8", p: "#c9bc95", q: "#b3a67f" }, { P: "#e6dcbc", p: "#ccc09a", q: "#b6a985" }],
  muroTienda: { M: "#d98f4e", m: "#a56a34", D: "#8a5528", B: "#3a76c4", W: "#f2f4f8", b: "#2b5a9e" },
  muroCasa: { M: "#b0713f", m: "#7d4e29", D: "#6e4523", V: "#4a2d14", W: "#cfe6ef", w: "#ffffff" },
  muroCentro: { M: "#e57373", m: "#a84f4f", D: "#964545", V: "#5a2d2d", W: "#fdf6f0", R: "#e5484d", w: "#ffffff" },
  muroGimnasio: { M: "#7b5cd6", m: "#513aa0", D: "#4a3785", V: "#2e2160", W: "#d9d2f2", w: "#f2eefc" },
  puerta: { D: "#5d3a1e", H: "#8a5a2e", K: "#4a2c12", W: "#ffd93b", L: "#a3885a" },
  toldo: { M: "#d98f4e", m: "#a56a34", B: "#3a76c4", W: "#f2f4f8", b: "#2b5a9e" },
  letrero: { T: "#b59a6a", t: "#a3885a", D: "#6e4523", W: "#e8d9b0", d: "#8a6f44" },
  tierraflor: { T: "#b59a6a", t: "#a3885a", L: "#cbb287", d: "#8f7448", F: "#e5484d", Y: "#ffd93b", g: "#5e9c40" }
};
const PIX_TECHOS = {
  tienda: { T: "#a8602a", t: "#8a4d20", D: "#6e3d19", L: "#c47a3c" },
  casa: { T: "#7d4a24", t: "#653a1c", D: "#523016", L: "#98603a" },
  centro: { T: "#b03e3e", t: "#93302f", D: "#782625", L: "#cc5a5a" },
  gimnasio: { T: "#54389e", t: "#422b7d", D: "#342163", L: "#6f4cc0" }
};
const PIX_OBJETOS = {
  pocion: { filas: ["...WW...","...WW...","..GGGG..",".GGGGGG.",".GGRRGG.",".GRRRRG.",".GGRRGG.","..GGGG.."], paleta: { W: "#c9a36a", G: "#8fd4e8", R: "#e5484d" } },
  caramelo: { filas: ["........","..RRRR..",".RRWWRR.",".RWWRRR.",".RRRRRR.",".RRRRRW.","..RRRR..","........"], paleta: { R: "#e0559a", W: "#ffe3f1" } },
  zapato: { filas: ["........","........",".KKK....",".KKKK...",".KKKKKKK",".KKKKKWW",".WWWWWWW","........"], paleta: { K: "#e5484d", W: "#f5f0e6" } },
  superpocion: { filas: ["...WW...","...WW...",".GGGGGG.",".GYYYYG.",".GYRRYG.",".GYRRYG.",".GYYYYG.","..GGGG.."], paleta: { W: "#c9a36a", G: "#8fd4e8", Y: "#f2c531", R: "#e5484d" } },
  superzapato: { filas: ["........",".....Y..",".KKK....",".KKKK...",".KKKKKKK",".KKKKKWW",".WWWWWWW","........"], paleta: { K: "#f2c531", W: "#f5f0e6", Y: "#e5484d" } }
};
const MURO_TILES = { tienda: PIX_MURO_LISO, casa: PIX_MURO_LISO, gimnasio: PIX_MURO_VENTANA, centro: PIX_MURO_LISO };
function paletaPersona(npc) {
  const p = npc.pixel || {};
  return { H: p.gorra || p.pelo || "#5a3a1e", S: p.piel || "#e8b98a", K: "#1c1c1c", C: p.camisa || "#4a90d9", P: p.pantalon || "#3b4a63", B: "#2b2b2b" };
}
function paletaJugador() {
  return { R: "#d94f52", W: "#f5f0e6", S: "#e8b98a", C: "#d94f52", B: "#5a3a1e", P: "#3b5b8f", K: "#2b2b2b" };
}
function fondoCamino(x, y, variante) {
  const cartel = (LETREROS[estado.area] || {})[x + "," + y];
  if (cartel) return fondoPixel("letrero" + variante, PIX_LETRERO, PIX_PALETAS.letrero);
  if ((x * 3 + y * 7) % 9 === 2) return fondoPixel("camiflor" + variante, PIX_TIERRA_FLOR, PIX_PALETAS.tierraflor);
  return fondoPixel("tierra" + variante, PIX_TIERRA, PIX_PALETAS.camino[variante]);
}
function fondoCasilla(x, y) {
  const variante = (x * 7 + y * 13) % 2;
  const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
  if (ed) {
    if (ed.puerta.x === x && ed.puerta.y === y) return fondoPixel("puerta", PIX_PUERTA, PIX_PALETAS.puerta);
    if (y === ed.y) return fondoPixel("techo-" + ed.tipo, PIX_TECHO, PIX_TECHOS[ed.tipo]);
    if (ed.tipo === "tienda" && y === ed.y + 1) return fondoPixel("toldo", PIX_TOLDO, PIX_PALETAS.toldo);
    if (ed.tipo === "centro" && (x - ed.x) % 2 === 1) return fondoPixel("muro-centro-simbolo", PIX_MURO_SIMBOLO, PIX_PALETAS.muroCentro);
    if (ed.tipo === "gimnasio") return fondoPixel("muro-gimnasio", PIX_MURO_VENTANA, PIX_PALETAS.muroGimnasio);
    const liso = ed.tipo === "casa" && (x - ed.x) === 0 && y === ed.y + 1;
    return fondoPixel("muro-" + ed.tipo + (liso ? "-v" : ""), liso ? PIX_MURO_VENTANA : MURO_TILES[ed.tipo], PIX_PALETAS["muro" + ed.tipo.charAt(0).toUpperCase() + ed.tipo.slice(1)]);
  }
  if (estado.area === 4) {
    if (PRADO4.has(x + "," + y)) return fondoPixel("prado4" + variante, variante === 0 ? PIX_HIERBA_ALTA_A : PIX_HIERBA_ALTA_B, PIX_PALETAS.hierba[variante]);
    if (CAMINO4N.has(x + "," + y) || CAMINO4S.has(x + "," + y) || CAMINO4.has(x + "," + y)) return fondoCamino(x, y, variante);
    if (ROCA4.has(x + "," + y)) return fondoPixel("roca" + variante, PIX_ROCA, PIX_PALETAS.roca[variante]);
    return fondoPixel("tierra" + variante, PIX_TIERRA, PIX_PALETAS.camino[variante]);
  }
  if (x < anchoPisoFila(y)) return fondoPixel("piso" + variante, PIX_PISO, PIX_PALETAS.piso[variante]);
  if (CAMINOS_TOWN[estado.area] && CAMINOS_TOWN[estado.area].has(x + "," + y)) return fondoCamino(x, y, variante);
  if ((estado.area === 1 || estado.area === 3) && PRADO.has(x + "," + y)) {
    if ((x * 5 + y * 3) % 7 === 3) return fondoPixel("pradoflor" + variante, PIX_HIERBA_FLOR, PIX_PALETAS.hierba[variante]);
    return fondoPixel("prado" + variante, variante === 0 ? PIX_HIERBA_ALTA_A : PIX_HIERBA_ALTA_B, PIX_PALETAS.hierba[variante]);
  }
  if ((x * 5 + y * 3) % 7 === 3) return fondoPixel("hierbaflor" + variante, PIX_HIERBA_FLOR, PIX_PALETAS.hierba[variante]);
  return fondoPixel("hierba" + variante, variante === 0 ? PIX_HIERBA_A : PIX_HIERBA_B, PIX_PALETAS.hierba[variante]);
}
function mostrarPantalla(nombre) {
  document.querySelectorAll(".pantalla").forEach((p) => p.classList.remove("activa"));
  $("#pantalla-" + nombre).classList.add("activa");
}

function log(texto, clase = "") {
  const caja = $("#log");
  const p = document.createElement("p");
  if (clase) p.className = clase;
  p.textContent = texto;
  caja.appendChild(p);
  caja.scrollTop = caja.scrollHeight;
}

function limpiarLog() {
  $("#log").innerHTML = "";
}

function barraHp(el, hp, hpMax) {
  const pct = Math.max(0, (hp / hpMax) * 100);
  el.style.width = pct + "%";
  el.classList.toggle("medio", pct <= 50 && pct > 20);
  el.classList.toggle("bajo", pct <= 20);
}

function actualizarUI() {
  const j = estado.jugador, r = estado.rival;
  $("#jugador-nombre").textContent = j.nombre;
  $("#rival-nombre").textContent = r.nombre;
  $("#jugador-nivel").textContent = "Nv. " + j.nivel;
  $("#rival-nivel").textContent = "Nv. " + r.nivel;
  barraHp($("#jugador-hp"), j.hp, j.hpMax);
  barraHp($("#rival-hp"), r.hp, r.hpMax);
  $("#jugador-hp-num").textContent = `${Math.max(0, j.hp)} / ${j.hpMax} PS`;
  $("#jugador-estados").innerHTML = chipsEstado(j);
  $("#rival-estados").innerHTML = chipsEstado(r);
}

function chipsEstado(m) {
  let chips = "";
  if (m.venenoTurnos > 0) chips += '<span class="chip veneno">☠ Envenenado</span>';
  if (m.ataqueMod < 1) chips += '<span class="chip ataque">💀 Ataque ↓</span>';
  if (m.defensaMod > 1) chips += '<span class="chip defensa">🛡 Defensa ↑</span>';
  return chips;
}

function danoFlotante(ladoJugador, texto, curacion = false) {
  const arena = $(".arena");
  const el = document.createElement("span");
  el.className = "dano-flotante" + (curacion ? " curacion" : "");
  el.textContent = texto;
  el.style.left = (ladoJugador ? 55 : 22) + Math.random() * 12 + "%";
  el.style.top = (ladoJugador ? 48 : 26) + Math.random() * 8 + "%";
  arena.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function sacudir(m, ladoJugador) {
  const sprite = ladoJugador ? $("#jugador-sprite") : $("#rival-sprite");
  sprite.classList.add("golpeado");
  vibrar(45);
  setTimeout(() => sprite.classList.remove("golpeado"), 320);
}

function desmayar(m, ladoJugador) {
  const sprite = ladoJugador ? $("#jugador-sprite") : $("#rival-sprite");
  sprite.classList.add("desmayado");
  vibrar([120, 80, 200]);
}

function limpiarAnimaciones() {
  ["#jugador-sprite", "#rival-sprite"].forEach((s) => $(s).classList.remove("desmayado", "golpeado"));
}

function prepararRival(rivalInst) {
  estado.rival = rivalInst;
  insertarSprite($("#rival-sprite"), estado.rival.id);
  $("#rival-sprite").classList.remove("desmayado", "golpeado");
}
function prepararJugador() {
  insertarSprite($("#jugador-sprite"), estado.jugador.id);
  $("#jugador-sprite").classList.remove("desmayado", "golpeado");
}

async function encadenarSiguiente() {
  const j = estado.jugador;
  j.venenoTurnos = 0;
  j.ataqueMod = 1;
  j.defensaMod = 1;
  j.cooldownEspecial = 0;
  const descanso = Math.round(j.hpMax * 0.25);
  j.hp = Math.min(j.hpMax, j.hp + descanso);

  prepararRival(estado.pendientes.shift());
  limpiarLog();
  actualizarUI();
  pintarMenu();
  log(`🏆 ¡VICTORIA #${estado.victorias}! Se van apilando los K.O.`, "destacado");
  log(`${j.nombre} recupera ${descanso} PS entre peleas (y se quita veneno y modos).`, "curacion");
  await sleep(600);
  log(`¡ENTRA ${estado.rival.nombre}! ¡Cómo escalera de memes!`);
}

async function coronarCampeon() {
  $("#titulo-final").textContent = "👑 ¡CAMPEÓN POKEMEME!";
  $("#titulo-final").style.color = "var(--verde-oscuro)";
  insertarSprite($("#sprite-final"), estado.jugador.id);
  $("#frase-final").textContent = `${estado.jugador.nombre} limpió la cadena completa: ${estado.victorias} victorias seguidas. "${estado.jugador.fraseVictoria}"`;
  vibrar([60, 50, 60, 50, 180, 80, 260]);
  mostrarPantalla("final");
}

function pintarMenu() {
  const menu = $("#menu-ataques");
  menu.innerHTML = "";
  estado.jugador.ataques.forEach((atk, i) => {
    const btn = document.createElement("button");
    btn.className = "btn-ataque " + (atk.clase && atk.clase.startsWith("atk-") && atk.clase !== "atk-secreto" ? atk.clase : atk.especial ? "atk-secreto" : atk.clase);
    const etiquetaTipo = atk.especial ? "⭐ ESPECIAL" : (atk.tipo.charAt(0).toUpperCase() + atk.tipo.slice(1));
    const lineaCda = atk.especial && estado.jugador.cooldownEspecial > 0 ? ` ⏳ ${estado.jugador.cooldownEspecial}` : "";
    btn.innerHTML = `${atk.nombre}<small>${etiquetaTipo}${atk.potencia ? " · Pto " + atk.potencia : " · Curación"}${lineaCda}</small>`;
    btn.disabled = estado.turnoBloqueado || (atk.especial && estado.jugador.cooldownEspecial > 0);
    btn.addEventListener("click", () => turnoJugador(i));
    menu.appendChild(btn);
  });
  if (estado.salvaje) {
    const cap = document.createElement("button");
    cap.className = "btn-ataque atk-agua";
    cap.innerHTML = "⚽ CAPTURAR<small>Zapato Poké · mejor con poca vida</small>";
    cap.disabled = estado.turnoBloqueado;
    cap.addEventListener("click", () => intentarCaptura());
    menu.appendChild(cap);
  }
}

function calcularDano(atk, lanzador, receptor) {
  if (!atk.potencia) return { dano: 0, danoText: "", critico: false, eficacia: 1 };
  const eficacia = multiplicadorTipo(atk.tipo, receptor.tipo);
  if (eficacia === 0) return { dano: 0, danoText: "", critico: false, eficacia: 0 };
  const critico = Math.random() < 0.12 ? 1.5 : 1;
  const azar = 0.85 + Math.random() * 0.25;
  const base = (atk.potencia * (lanzador.ataque * lanzador.ataqueMod)) / (receptor.defensa * receptor.defensaMod);
  const dano = Math.max(1, Math.round(base * eficacia * critico * azar * 0.75));
  return { dano, critico: critico > 1, eficacia };
}

async function aplicarAtaque(lanzador, receptor, atk, lanzadorEsJugador) {
  log(`${lanzador.nombre} usa ${atk.nombre.toUpperCase()} y ${atk.texto}.`);
  if (atk.especial) vibrar([60, 50, 140]);
  await sleep(650);

  if (atk.cura) {
    const cura = atk.cura;
    lanzador.hp = Math.min(lanzador.hpMax, lanzador.hp + cura);
    danoFlotante(lanzadorEsJugador, "+" + cura, true);
    actualizarUI();
    log(`${lanzador.nombre} recupera ${cura} PS. ¡Qué vida más sana!`, "curacion");
    sonar("curar");
    sacudir(lanzador, lanzadorEsJugador);
    await sleep(650);
  }

  if (atk.potencia) {
    const { dano, critico, eficacia } = calcularDano(atk, lanzador, receptor);
    if (Math.random() < 0.08) {
      log(`…pero falló. Puro nabo, cero estilo.`);
      sonar("fallo");
      await sleep(650);
    } else if (eficacia === 0) {
      log(`El ataque rebota sin efecto fantasmal: ${inmuneMensaje}`, "destacado");
      sonar("inmune");
      await sleep(650);
    } else {
      receptor.hp = Math.max(0, receptor.hp - dano);
      sonar(critico ? "critico" : "golpe");
      danoFlotante(!lanzadorEsJugador, "-" + dano);
      sacudir(receptor, !lanzadorEsJugador);
      actualizarUI();
      if (critico) log("¡GOLPE CRÍTICO! ¡Sonó como cataclismo de feria!");
      if (eficacia > 1) log(inicioEfectivoMensaje[atk.tipo] || "¡Es superficaz!", "destacado");
      if (eficacia < 1) log(pocoEfectivoMensaje);
      if (atk.veneno && receptor.venenoTurnos === 0 && Math.random() < 0.4) {
        receptor.venenoTurnos = 3;
        vibrar([80, 70, 80]);
        log(`¡${receptor.nombre} se infecta con la herrumbre! ¡Está VENENADO!`, "destacado");
        sonar("veneno");
      }
      if (eficacia === 1 && !critico) log(`Le bajó ${dano} PS a ${receptor.nombre}.`);
      await sleep(650);

      if (atk.drena && dano > 0) {
        const drenado = Math.min(dano, atk.drena);
        lanzador.hp = Math.min(lanzador.hpMax, lanzador.hp + drenado);
        danoFlotante(lanzadorEsJugador, "+" + drenado, true);
        actualizarUI();
        log(`${lanzador.nombre} absorbe ${drenado} PS con labial fresco. 💋 Qué presentado.`, "curacion");
        sonar("curar");
        await sleep(600);
      }
    }
  }
}

function elegirMovimientoCpu(cpu) {
  const disponibles = cpu.ataques.map((a, i) => ({ a, i })).filter((x) => !x.a.especial || cpu.cooldownEspecial === 0);
  if (cpu.hp < cpu.hpMax * 0.25) {
    const cura = disponibles.find((x) => x.a.cura);
    if (cura) return cura.i;
  }
  const especial = disponibles.find((x) => x.a.especial);
  if (especial) {
    const umbral = especial.a.cura ? 0.5 : 0.8;
    if (cpu.hp < cpu.hpMax * umbral && Math.random() < 0.8) return especial.i;
  }
  const normales = disponibles.filter((x) => !x.a.especial);
  return normales[Math.floor(Math.random() * normales.length)].i;
}

function pasarTurnoEstados(ladoJugador) {
  const m = ladoJugador ? estado.jugador : estado.rival;
  if (m.venenoTurnos > 0) {
    const dano = Math.max(3, Math.round(m.hpMax * 0.07));
    m.hp = Math.max(0, m.hp - dano);
    m.venenoTurnos--;
    danoFlotante(ladoJugador, "-" + dano);
    actualizarUI();
    log(`${m.nombre} sufre por el tétanos/hierro… pierde ${dano} PS.`, "destacado");
  }
  if (m.cooldownEspecial > 0) m.cooldownEspecial--;
}

function deshabilitar(x) {
  estado.turnoBloqueado = x;
  pintarMenu();
}

async function turnoJugador(indice) {
  if (estado.turnoBloqueado || !estado.jugador || !estado.rival) return;
  deshabilitar(true);
  await ejecutarRonda(indice);
  deshabilitar(false);
}

async function ejecutarRonda(indiceJugador) {
  const j = estado.jugador, r = estado.rival;
  const atkJ = j.ataques[indiceJugador];

  if (atkJ.especial) j.cooldownEspecial = 3;
  await aplicarAtaque(j, r, atkJ, true);

  if (r.hp <= 0) {
    desmayar(r, false);
    log(`¡${r.nombre} se queda K.O.!`);
    await sleep(900);
    return finalizar(true);
  }

  await sleep(350);
  const idxCpu = elegirMovimientoCpu(r);
  const atkC = r.ataques[idxCpu];
  if (atkC.especial) r.cooldownEspecial = 3;
  await aplicarAtaque(r, j, atkC, false);

  if (j.hp <= 0) {
    desmayar(j, true);
    log(`¡${j.nombre} se queda K.O.!`);
    await sleep(900);
    return finalizar(false);
  }

  await pasarTurnoEstados(true);
  if (j.hp <= 0) {
    desmayar(j, true);
    log(`¡${j.nombre} se rinde ante el veneno!`);
    await sleep(900);
    return finalizar(false);
  }
  await pasarTurnoEstados(false);
  if (r.hp <= 0) {
    desmayar(r, false);
    log(`¡${r.nombre} se rinde ante el veneno!`);
    await sleep(900);
    return finalizar(true);
  }

  pintarMenu();
}

async function finalizarSalvaje(ganoJugador) {
  if (ganoJugador) {
    const xp = 15 + estado.rival.nivel * 5;
    const monedas = 10 + estado.rival.nivel * 4;
    estado.monedas += monedas;
    sonar("monedas");
    log(`¡${estado.jugador.nombre} gana ${xp} PX y ${monedas} monedas 💰!`);
    ganarXP(estado.jugador, xp);
    await sleep(700);
    quitarZona();
    const mensaje = pokedexCompleta()
      ? `🏆 ¡${estado.rival.nombre} derrotado y POKÉDEX COMPLETA!`
      : `¡${estado.rival.nombre} derrotado! +${xp} PX. De vuelta al mapa…`;
    salirAlMapa(mensaje);
    return;
  }
  sonar("derrota");
  log(`¡${estado.jugador.nombre} se desmayó! El equipo corre al Centro Pokememe…`);
  await sleep(800);
  curarEquipo();
  salirAlMapa("Fuiste derrotado… el Centro Pokememe curó a tu equipo gratis.");
}

async function intentarCaptura() {
  if (estado.turnoBloqueado || !estado.salvaje) return;
  deshabilitar(true);
  log(`¡Le lanzas el ZAPATO POKÉ a ${estado.rival.nombre}! ⚽`);
  sonar("lanzamiento");
  await sleep(700);
  const ratio = estado.rival.hp / estado.rival.hpMax;
  let p = ratio < 0.25 ? 0.75 : ratio < 0.5 ? 0.45 : 0.15;
  if (estado.equipo[estado.rival.id]) p *= 1.4;
  p = Math.min(0.95, p + estado.bonusCaptura);
  estado.bonusCaptura = 0;
  if (Math.random() < p) {
    log(`¡1… 2… 3… CAPTURADO! ¡${estado.rival.nombre} es tuyo!`, "destacado");
    sonar("capturaOk");
    vibrar([60, 50, 60, 50, 180]);
    estado.rival.hp = estado.rival.hpMax;
    estado.equipo[estado.rival.id] = estado.rival;
    estado.monedas += 15;
    await sleep(800);
    quitarZona();
    salirAlMapa(pokedexCompleta()
      ? `¡${estado.rival.nombre} capturado! 🏆 ¡POKÉDEX COMPLETA!`
      : `¡${estado.rival.nombre} capturado! Ya son ${Object.keys(estado.equipo).length}/8 en el equipo.`);
    return;
  }
  log(`¡${estado.rival.nombre} patada el zapato y se escapó! ¡Qué rabia!`);
  sonar("captura");
  await sleep(600);
  const idxCpu = elegirMovimientoCpu(estado.rival);
  const atkC = estado.rival.ataques[idxCpu];
  if (atkC.especial) estado.rival.cooldownEspecial = 3;
  await aplicarAtaque(estado.rival, estado.jugador, atkC, false);
  if (estado.jugador.hp <= 0) {
    desmayar(estado.jugador, true);
    log(`¡${estado.jugador.nombre} se queda K.O.!`);
    await sleep(800);
    return finalizarSalvaje(false);
  }
  await pasarTurnoEstados(true);
  if (estado.jugador.hp <= 0) {
    desmayar(estado.jugador, true);
    log(`¡${estado.jugador.nombre} se rinde ante el veneno!`);
    await sleep(800);
    return finalizarSalvaje(false);
  }
  deshabilitar(false);
}

async function finalizar(ganoJugador) {
  if (estado.salvaje) return finalizarSalvaje(ganoJugador);
  if (estado.jefatura) return finalizarJefatura(ganoJugador);
  if (ganoJugador) {
    estado.victorias++;
    sonar("victoria");
    if (estado.pendientes.length === 0) return coronarCampeon();
    return encadenarSiguiente();
  }
  sonar("derrota");
  const perdedor = estado.jugador;
  $("#titulo-final").textContent = "💀 PERDISTE";
  $("#titulo-final").style.color = "var(--rojo)";
  insertarSprite($("#sprite-final"), estado.rival.id);
  const racha = estado.victorias > 0
    ? `${estado.victorias} victoria${estado.victorias === 1 ? "" : "s"} seguidas antes de caer.`
    : "cero victorias… pasa el MADUDACO.";
  $("#frase-final").textContent = `${estado.rival.nombre} te frenó: ${racha} ${perdedor.fraseDerrota}`;
  vibrar([200, 100, 300]);
  mostrarPantalla("final");
}

function iniciarBatalla(idJugador) {
  estado.victorias = 0;
  prepararPendientes(idJugador);
  estado.jugador = instancia(idJugador, 5);
  prepararRival(estado.pendientes.shift());
  prepararJugador();
  limpiarLog();
  actualizarUI();
  estado.turnoBloqueado = false;
  mostrarPantalla("batalla");
  sonar("batalla");
  log(`¡${estado.jugador.nombre} vs ${estado.rival.nombre}! ¡Que goleada empiece!`);
  log(`Modo cadena: si ganas, entra otro rival al toque (${estado.pendientes.length + 1} en total). ➡`);
  pintarMenu();
}

function pintarSelección(modo) {
  estado.modoSeleccion = modo || "cadena";
  const cont = $("#tarjetas");
  cont.innerHTML = "";
  Object.values(MONSTRUOS).forEach((m) => {
    const card = document.createElement("div");
    card.className = "tarjeta";
    card.innerHTML = `
      <div class="sprite-mini" data-sprite="${m.id}"></div>
      <div class="nombre-m">${m.nombre}</div>
      <span class="tipo-m ${m.claseCss}">${m.tipo.toUpperCase()}</span>
      <p class="descripcion-m">${m.descripcion}</p>
      <div class="stats-m">
        <p><strong>HP</strong> ${m.hpMax}</p>
        <p><strong>ATK</strong> ${m.ataque}</p>
        <p><strong>DEF</strong> ${m.defensa}</p>
        <p><strong>VEL</strong> ${m.velocidad}</p>
      </div>`;
    card.addEventListener("click", () => {
      sonar("menu");
      if (estado.modoSeleccion === "mapa") {
        if (!estado.equipo[m.id]) estado.equipo[m.id] = instancia(m.id, 5);
        estado.activo = m.id;
        entrarMapa();
      } else {
        iniciarBatalla(m.id);
      }
    });
    cont.appendChild(card);
  });
  cont.querySelectorAll("[data-sprite]").forEach((el) => insertarSprite(el, el.dataset.sprite));
}

function pintarSelecciónMini() {
  document.querySelectorAll("[data-sprite]").forEach((el) => insertarSprite(el, el.dataset.sprite));
}

function curarEquipo() {
  Object.values(estado.equipo).forEach((m) => {
    m.hp = m.hpMax;
    m.venenoTurnos = 0;
    m.cooldownEspecial = 0;
    m.ataqueMod = 1;
    m.defensaMod = 1;
  });
}

function pokedexCompleta() {
  return Object.keys(estado.equipo).length >= Object.keys(MONSTRUOS).length;
}

function generarZonas(xMin = PUEBLO.w, permitidas = null, maxIds = 99, bonusNivel = 0) {
  const libres = [];
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = xMin; x < MAPA_COLS; x++) {
      if (x === estado.posJugador.x && y === estado.posJugador.y) continue;
      if (permitidas && !permitidas.has(x + "," + y)) continue;
      libres.push({ x, y });
    }
  }
  const barajadas = mezclar(libres);
  const ocupadas = new Set();
  const ids = mezclar(Object.keys(MONSTRUOS).filter((id) => !(id in estado.equipo))).slice(0, maxIds);
  estado.zonas = ids.map((id) => {
    const tam = 2 + Math.floor(Math.random() * 3);
    let celdas = null;
    for (let i = 0; i < barajadas.length && !celdas; i++) {
      const ax = barajadas[i].x, ay = barajadas[i].y;
      if (ocupadas.has(ax + "," + ay)) continue;
      const grupo = [{ x: ax, y: ay }];
      let guardia = 0;
      while (grupo.length < tam && guardia < 50) {
        guardia++;
        const base = grupo[Math.floor(Math.random() * grupo.length)];
        const dir = Object.values(DIRECCIONES)[Math.floor(Math.random() * 4)];
        const nx = base.x + dir[0];
        const ny = base.y + dir[1];
        if (nx < xMin || ny < 0 || nx >= MAPA_COLS || ny >= MAPA_FILAS) continue;
        if (permitidas && !permitidas.has(nx + "," + ny)) continue;
        if (ocupadas.has(nx + "," + ny) || grupo.some((c) => c.x === nx && c.y === ny)) continue;
        grupo.push({ x: nx, y: ny });
      }
      if (grupo.length >= 2) celdas = grupo;
    }
    if (!celdas) return null;
    celdas.forEach((c) => ocupadas.add(c.x + "," + c.y));
    return { id, nivel: 2 + Math.floor(Math.random() * 4) + bonusNivel, celdas };
  }).filter(Boolean);
}

function generarObjetos(xMin = PUEBLO.w, permitidas = null, cantidad = 4) {
  const tipos = ["pocion", "pocion", "caramelo", "zapato", "caramelo", "pocion"].slice(0, cantidad);
  const nuevos = [];
  tipos.forEach((tipo) => {
    for (let i = 0; i < 300; i++) {
      const x = xMin + Math.floor(Math.random() * (MAPA_COLS - xMin));
      const y = Math.floor(Math.random() * MAPA_FILAS);
      if (estado.posJugador.x === x && estado.posJugador.y === y) continue;
      if (NPCS.some((n) => n.area === estado.area && n.x === x && n.y === y)) continue;
      if (permitidas && !permitidas.has(x + "," + y)) continue;
      if ((LETREROS[estado.area] || {})[x + "," + y]) continue;
      if (estado.zonas.some((z) => z.celdas.some((c) => c.x === x && c.y === y))) continue;
      if (nuevos.some((o) => o.x === x && o.y === y)) continue;
      nuevos.push({ x, y, tipo });
      return;
    }
  });
  estado.objetos = nuevos;
}

function pintarMochila() {
  const cont = $("#mochila");
  if (!cont) return;
  cont.innerHTML = "";
  const fila = document.createElement("div");
  fila.classList.add("mochila-fila");
  [["medallaMigra", "🏅 Medalla Bigata"], ["medallaTormenta", "🌪️ Medalla Tormenta"]].forEach(([bandera, etiqueta]) => {
    if (!estado[bandera]) return;
    const med = document.createElement("span");
    med.classList.add("monedas");
    med.textContent = etiqueta;
    fila.appendChild(med);
  });
  const mon = document.createElement("span");
  mon.classList.add("monedas");
  mon.textContent = `💰 ${estado.monedas}`;
  fila.appendChild(mon);
  [["pocion", "🧪 Poción (45 PS)"], ["zapato", "👟 Zapato Dorado (+20%)"], ["caramelo", "🍬 Caramelo (+40 PX)"], ["superpocion", "💊 Super Poción (90 PS)"], ["superzapato", "🥾 Super Zapato (+40%)"]].forEach(([tipo, etiqueta]) => {
    const b = document.createElement("button");
    b.classList.add("btn-mochila");
    b.textContent = `${etiqueta} ×${estado.mochila[tipo]}`;
    b.addEventListener("click", () => usarObjeto(tipo));
    fila.appendChild(b);
  });
  cont.appendChild(fila);
}

function usarObjeto(tipo) {
  if (!estado.mochila[tipo]) return;
  const m = estado.equipo[estado.activo];
  if (!m) return;
  if (tipo === "pocion") {
    if (m.hp >= m.hpMax) {
      sonar("error");
      $("#mapa-mensaje").textContent = `${m.nombre} ya está llenito de vida.`;
      return;
    }
    estado.mochila.pocion--;
    m.hp = Math.min(m.hpMax, m.hp + 45);
    $("#mapa-mensaje").textContent = `🧪 ${m.nombre} recuperó 45 PS.`;
    sonar("curar");
  } else if (tipo === "zapato") {
    estado.mochila.zapato--;
    estado.bonusCaptura = 0.2;
    $("#mapa-mensaje").textContent = "👟 Zapato Dorado activado: tu próxima captura tendrá +20% de probabilidad.";
    sonar("objeto");
  } else if (tipo === "superpocion") {
    if (m.hp >= m.hpMax) {
      sonar("error");
      $("#mapa-mensaje").textContent = `${m.nombre} ya está llenito de vida.`;
      return;
    }
    estado.mochila.superpocion--;
    m.hp = Math.min(m.hpMax, m.hp + 90);
    $("#mapa-mensaje").textContent = `💊 ${m.nombre} recuperó 90 PS.`;
    sonar("curar");
  } else if (tipo === "superzapato") {
    estado.mochila.superzapato--;
    estado.bonusCaptura = 0.4;
    $("#mapa-mensaje").textContent = "🥾 Super Zapato activado: tu próxima captura tendrá +40% de probabilidad.";
    sonar("objeto");
  } else {
    estado.mochila.caramelo--;
    ganarXP(m, 40);
    $("#mapa-mensaje").textContent = `🍬 ${m.nombre} se comió el caramelo (+40 PX).`;
    sonar("objeto");
  }
  vibrar(20);
  pintarEquipo();
  pintarMochila();
}

const STOCKS = {
  clasica: [["pocion", "🧪 Poción", "cura 45 PS"], ["zapato", "👟 Zapato Dorado", "+20% captura"], ["caramelo", "🍬 Caramelo Raro", "+40 PX"]],
  brava: [["superpocion", "💊 Super Poción", "cura 90 PS"], ["superzapato", "🥾 Super Zapato", "+40% captura"], ["caramelo", "🍬 Caramelo Raro", "+40 PX"], ["pocion", "🧪 Poción", "cura 45 PS"]]
};
function pintarTienda() {
  const cont = $("#tienda-items");
  if (!cont) return;
  cont.innerHTML = "";
  (estado.area === 5 ? STOCKS.brava : STOCKS.clasica).forEach(([tipo, nombre, detalle]) => {
    const b = document.createElement("button");
    b.innerHTML = `${nombre}<br><small>${detalle} · ${PRECIOS[tipo]} 💰</small>`;
    b.addEventListener("click", () => comprar(tipo));
    cont.appendChild(b);
  });
}
function comprar(tipo) {
  if (estado.monedas < PRECIOS[tipo]) {
    sonar("error");
    $("#mapa-mensaje").textContent = "❌ No te alcanza. ¡Gana monedas peleando en las zonas oscuras!";
    return;
  }
  estado.monedas -= PRECIOS[tipo];
  estado.mochila[tipo]++;
  vibrar(25);
  pintarMochila();
  sonar("compra");
  $("#mapa-mensaje").textContent = `🛒 ¡Compraste ${OBJETO_NOMBRE[tipo]}! Te quedan 💰 ${estado.monedas}`;
}
function abrirTienda() {
  pintarTienda();
  $("#tienda").classList.add("abierta");
  $("#mapa-mensaje").textContent = estado.area === 5 ? "🏪 TIENDA DE PUEBLO BRAVO: objetos de primera. ¡Compra con tus monedas 💰!" : "🏪 ¡Bienvenido a la TIENDA! Compra con tus monedas 💰.";
  sonar("menu");
}

function cerrarTienda() {
  $("#tienda").classList.remove("abierta");
}

function cambiarArea(nueva, entrada) {
  CAMARA_POS = null;
  estado.guardado[estado.area] = { zonas: estado.zonas, objetos: estado.objetos };
  estado.area = nueva;
  estado.posJugador = { ...entrada };
  const g = estado.guardado[nueva];
  if (g) {
    estado.zonas = g.zonas.filter((z) => !(z.id in estado.equipo));
    estado.objetos = g.objetos;
  } else if (nueva === 4) {
    generarZonas(6, PRADO4, 4, 3);
    generarObjetos(0, RUTA4, 2);
    [["2,8", "superpocion"], ["11,2", "superzapato"], ["15,8", "caramelo"], ["19,0", "caramelo"], ["19,9", "pocion"]].forEach(([celda, tipo]) => {
      if (!estado.objetos.some((o) => o.x + "," + o.y === celda)) estado.objetos.push({ x: +celda.split(",")[0], y: +celda.split(",")[1], tipo });
    });
  } else if (nueva === 5) {
    estado.zonas = [];
    estado.objetos = [];
    [["19,1", "superpocion"], ["19,9", "superzapato"], ["19,4", "caramelo"]].forEach(([celda, tipo]) => {
      if (!estado.objetos.some((o) => o.x + "," + o.y === celda)) estado.objetos.push({ x: +celda.split(",")[0], y: +celda.split(",")[1], tipo });
    });
  } else {
    generarZonas(13, PRADO);
    generarObjetos();
    if (nueva === 3) [["19,0", "caramelo"], ["19,9", "superpocion"]].forEach(([celda, tipo]) => {
      if (!estado.objetos.some((o) => o.x + "," + o.y === celda)) estado.objetos.push({ x: +celda.split(",")[0], y: +celda.split(",")[1], tipo });
    });
  }
  cerrarTienda();
  pintarMapa();
  $("#mapa-mensaje").textContent = `🚶 Llegaste a ${NOMBRES_AREA[nueva]}.` + (nueva === 3 ? " El GIMNASIO 🏟️ está aquí. Su líder: MIGRA." : nueva === 4 ? " El camino de tierra 🥾 serpentea entre rocas 🪨. ¡Entrenadores de montaña a la vista!" : nueva === 5 ? " El SEGUNDO GIMNASIO 🏟️ está aquí. Su líder: TORMENTA." : " ¡De vuelta a casa!");
  sonar("area");
}

function retarGimnasio(npc) {
  estado.jefatura = true;
  estado.jefeNPC = null;
  estado.jefeGym = npc;
  estado.premioNPC = 0;
  estado.jugador = estado.equipo[estado.activo];
  estado.jugador.venenoTurnos = 0;
  estado.jugador.cooldownEspecial = 0;
  estado.jugador.ataqueMod = 1;
  estado.jugador.defensaMod = 1;
  prepararRival(instancia(npc.equipo[0][0], npc.equipo[0][1]));
  prepararJugador();
  estado.pendientes = npc.equipo.slice(1).map(([id, nv]) => instancia(id, nv));
  estado.turnoBloqueado = false;
  limpiarLog();
  actualizarUI();
  mostrarPantalla("batalla");
  sonar("jefe");
  log(`🏟️ ¡${npc.nombre} despliega su equipo!`, "destacado");
  log(`¡Es un ${estado.rival.nombre} de gimnasio (Nv. ${estado.rival.nivel})!`);
  pintarMenu();
}

function retarEntrenador(npc) {
  estado.jefatura = true;
  estado.jefeNPC = npc.nombre;
  estado.jefeGym = null;
  estado.premioNPC = npc.premio;
  estado.jugador = estado.equipo[estado.activo];
  estado.jugador.venenoTurnos = 0;
  estado.jugador.cooldownEspecial = 0;
  estado.jugador.ataqueMod = 1;
  estado.jugador.defensaMod = 1;
  prepararRival(instancia(npc.equipo[0][0], npc.equipo[0][1]));
  prepararJugador();
  estado.pendientes = npc.equipo.slice(1).map(([id, nv]) => instancia(id, nv));
  estado.turnoBloqueado = false;
  limpiarLog();
  actualizarUI();
  mostrarPantalla("batalla");
  sonar("batalla");
  log(`⚔️ ¡${npc.nombre} te corta el paso!`, "destacado");
  log(`¡Saca un ${estado.rival.nombre} (Nv. ${estado.rival.nivel})!`);
  pintarMenu();
}

async function finalizarJefatura(ganoJugador) {
  const nombreJefe = estado.jefeNPC || (estado.jefeGym ? estado.jefeGym.nombre : "MIGRA");
  if (ganoJugador) {
    if (estado.pendientes.length) {
      const proximo = estado.pendientes.shift();
      log(`${nombreJefe}: "¡Vamos, ${proximo.nombre}!"`);
    sonar("batalla");
      await sleep(800);
      prepararRival(proximo);
      estado.jugador.venenoTurnos = 0;
      estado.jugador.cooldownEspecial = 0;
      estado.jugador.ataqueMod = 1;
      estado.jugador.defensaMod = 1;
      actualizarUI();
      pintarMenu();
      return;
    }
    if (estado.jefeNPC) {
      sonar("victoria");
      log(`🎉 ¡VENCISTE A ${estado.jefeNPC.toUpperCase()}!`, "destacado");
      vibrar([80, 50, 80]);
      estado.vencidos[estado.jefeNPC] = true;
      estado.monedas += estado.premioNPC;
      const premio = estado.premioNPC;
      estado.jefeNPC = null;
      await sleep(1000);
      salirAlMapa(`💸 Premio de ${premio} 💰. ¡Los entrenadores no son broma!`);
      return;
    }
    const jefe = estado.jefeGym;
    sonar("medalla");
    log(`🏅 ¡VENCISTE A ${nombreJefe.toUpperCase()}!`, "destacado");
    vibrar([100, 60, 100, 60, 300]);
    estado[jefe.medalla] = true;
    estado.monedas += jefe.premioMedalla;
    estado.jefeGym = null;
    await sleep(1000);
    salirAlMapa(`🏅 ¡${jefe.medallaNombre} conseguida! ${jefe.nombre} te paga ${jefe.premioMedalla} 💰. ¡Ese gimnasio ya es leyenda tuya!`);
    return;
  }
  sonar("derrota");
  log(`${nombreJefe}: "Vuelve cuando entrenes más, chama."`);
  estado.jefeNPC = null;
  estado.jefeGym = null;
  await sleep(900);
  curarEquipo();
  salirAlMapa(`${nombreJefe} te mandó a entrenar… ¡las zonas oscuras te esperan!`);
}

function quitarZona() {
  estado.zonas = estado.zonas.filter((z) => z !== estado.zonaActiva);
  estado.zonaActiva = null;
}

function pintarEquipo() {
  const cont = $("#equipo");
  cont.innerHTML = "";
  Object.values(estado.equipo).forEach((m) => {
    const el = document.createElement("div");
    el.className = "miembro" + (m.id === estado.activo ? " activo" : "");
    const mini = document.createElement("div");
    mini.className = "sprite-mini";
    const info = document.createElement("div");
    info.innerHTML = `<strong>${m.nombre}</strong><br>Nv. ${m.nivel} · XP ${m.xp}/${xpNecesaria(m)}<div class="mini-hp"><i style="width:${(m.hp / m.hpMax) * 100}%"></i></div>`;
    el.appendChild(mini);
    el.appendChild(info);
    insertarSprite(mini, m.id);
    el.addEventListener("click", () => {
      estado.activo = m.id;
      pintarEquipo();
      if (estado.zonas.length) pintarMapa();
    });
    cont.appendChild(el);
  });
}


let CAMARA_POS = null;
function camara() {
  if (estado.salvaje || estado.jefatura) return;
  const cam = $("#mapa-camara");
  const mapa = $("#mapa");
  if (!cam || !mapa || !mapa.children.length) return;
  const cell = mapa.children[0];
  if (!cell || typeof cell.offsetWidth !== "number" || !cell.offsetWidth) return;
  const pasoX = cell.offsetWidth + 2;
  const pasoY = cell.offsetHeight + 2;
  const px = 6 + estado.posJugador.x * pasoX + cell.offsetWidth / 2;
  const py = 6 + estado.posJugador.y * pasoY + cell.offsetHeight / 2;
  cam.scrollLeft = 0;
  cam.scrollTop = 0;
  const mw = mapa.offsetWidth, mh = mapa.offsetHeight;
  const vw = cam.clientWidth, vh = cam.clientHeight;
  if (!vw || !vh || !mw || !mh) return;
  const centroX = Math.min(0, Math.max(vw - mw, vw / 2 - px));
  const centroY = Math.min(0, Math.max(vh - mh, vh / 2 - py));
  if (!CAMARA_POS) CAMARA_POS = { x: centroX, y: centroY };
  const margenX = pasoX * 2;
  const margenY = pasoY * 2;
  let tx = CAMARA_POS.x;
  let ty = CAMARA_POS.y;
  const sx = px + tx;
  const sy = py + ty;
  if (sx < margenX) tx += margenX - sx;
  if (sx > vw - margenX) tx -= sx - (vw - margenX);
  if (sy < margenY) ty += margenY - sy;
  if (sy > vh - margenY) ty -= sy - (vh - margenY);
  tx = Math.min(0, Math.max(vw - mw, tx));
  ty = Math.min(0, Math.max(vh - mh, ty));
  if (!isFinite(tx) || !isFinite(ty)) return;
  CAMARA_POS.x = tx;
  CAMARA_POS.y = ty;
  mapa.style.transform = `translate(${tx}px, ${ty}px)`;
}

function pintarMapa() {
  pintarEquipo();
  pintarMochila();
  const cont = $("#mapa");
  cont.innerHTML = "";
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = 0; x < MAPA_COLS; x++) {
      const c = document.createElement("div");
      c.className = "casilla";
      const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
      if (ed) {
        c.classList.add("edificio", "edificio-" + ed.tipo);
        if (ed.puerta.x === x && ed.puerta.y === y) c.classList.add("puerta");
      } else if (x < anchoPisoFila(y)) {
        c.classList.add("pueblo");
      } else if (estado.area === 4) {
        if (PRADO4.has(x + "," + y)) c.classList.add("prado4");
        else if (CAMINO4N.has(x + "," + y) || CAMINO4S.has(x + "," + y) || CAMINO4.has(x + "," + y)) c.classList.add("tierra");
        else c.classList.add("roca");
      }
      c.style.backgroundImage = fondoCasilla(x, y);
      const npc = NPCS.find((n) => n.area === estado.area && n.x === x && n.y === y);
      if (npc) {
        c.classList.add("npc" + (npc.jefe ? " jefe" : "") + (npc.entrenador ? " entrenador" : ""));
        c.innerHTML = `<img class="pixel-npc" alt="${npc.nombre}" src="${datosPixel("npc:" + npc.nombre, PIX_PERSONA, paletaPersona(npc))}">`;
      }
      const obj = estado.objetos.find((o) => o.x === x && o.y === y);
      if (obj) {
        c.classList.add("objeto");
        const def = PIX_OBJETOS[obj.tipo];
        c.innerHTML = `<img class="pixel-objeto" alt="${OBJETO_NOMBRE[obj.tipo]}" src="${datosPixel("objeto:" + obj.tipo, def.filas, def.paleta)}">`;
      }
      const enZona = estado.zonas.some((z) => z.celdas.some((celda) => celda.x === x && celda.y === y));
      if (enZona) {
        c.classList.add("oscura");
        const variante = (x * 7 + y * 13) % 2;
        const enPradoZona = PRADO.has(x + "," + y) || PRADO4.has(x + "," + y);
        c.style.backgroundImage = enPradoZona
          ? fondoPixel("pradoOscuro" + variante, variante === 0 ? PIX_HIERBA_ALTA_A : PIX_HIERBA_ALTA_B, PIX_PALETAS.hierbaOscura[variante])
          : fondoPixel("caminoOscuro" + variante, PIX_TIERRA, PIX_PALETAS.caminoOscuro[variante]);
      }
      if (estado.posJugador.x === x && estado.posJugador.y === y) {
        c.classList.add("jugador");
        const s = document.createElement("div");
        s.className = "sprite-jugador";
        c.appendChild(s);
        insertarJugadorPixel(s, estado.activo, estado.dir, [0, 1, 0, 2][estado.paso]);
        const enEd = EDIFICIOS.some((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
        const enPiso = x < anchoPisoFila(y);
        const varianteCasilla = (x * 7 + y * 13) % 2;
        const enPrado4 = estado.area === 4 && PRADO4.has(x + "," + y);
        if ((!enEd && !enPiso && estado.area !== 4) || enPrado4) {
          const frente = document.createElement("div");
          frente.className = "hierba-frente";
          const enPrado = enPrado4 || (estado.area !== 4 && PRADO.has(x + "," + y));
          frente.style.backgroundImage = fondoPixel((enPrado ? "pradoFrente" : "hierbaFrente") + varianteCasilla, enPrado ? (varianteCasilla === 0 ? PIX_HIERBA_ALTA_A : PIX_HIERBA_ALTA_B) : (varianteCasilla === 0 ? PIX_HIERBA_A : PIX_HIERBA_B), PIX_PALETAS.hierba[varianteCasilla]);
          c.appendChild(frente);
        }
      }
      cont.appendChild(c);
    }
  }
  camara();
}

window.addEventListener("resize", camara);

function mover(dx, dy) {
  if (!$("#pantalla-mapa").classList.contains("activa") || estado.salvaje || estado.jefatura) return;
  cerrarTienda();
  if (estado.posJugador.x === MAPA_COLS - 1 && dx === 1) {
    if (estado.area === 1) cambiarArea(3, { x: 0, y: Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y)) });
    else if (estado.area === 3) cambiarArea(4, { x: 0, y: Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y)) });
    else if (estado.area === 4) cambiarArea(5, { x: 0, y: 5 });
    return;
  }
  if (estado.posJugador.x === 0 && dx === -1) {
    if (estado.area === 5) cambiarArea(4, { x: MAPA_COLS - 1, y: 5 });
    else if (estado.area === 4) cambiarArea(3, { x: MAPA_COLS - 1, y: Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y)) });
    else if (estado.area === 3) cambiarArea(1, { x: MAPA_COLS - 1, y: Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y)) });
    return;
  }
  let nx = Math.min(MAPA_COLS - 1, Math.max(0, estado.posJugador.x + dx));
  let ny = Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y + dy));
  if (nx === estado.posJugador.x && ny === estado.posJugador.y) return;
  const npc = NPCS.find((n) => n.area === estado.area && n.x === nx && n.y === ny);
  if (npc) {
    if (npc.entrenador && !estado.vencidos[npc.nombre]) {
      retarEntrenador(npc);
      return;
    }
    if (npc.jefe) {
      if (estado[npc.medalla]) {
        sonar("habla");
        $("#mapa-mensaje").textContent = `${npc.cara} ${npc.nombre}: "Ya tienes tu medalla. ¡Sigue cazando, campeón!"`;
      } else {
        retarGimnasio(npc);
      }
      return;
    }
    const i = (estado.npcLinea[npc.nombre] || 0) % npc.lineas.length;
    estado.npcLinea[npc.nombre] = (estado.npcLinea[npc.nombre] || 0) + 1;
    sonar("habla");
    $("#mapa-mensaje").textContent = `${npc.cara} ${npc.nombre}: "${npc.lineas[i]}"`;
    vibrar(15);
    return;
  }
  const ed = EDIFICIOS.find((e) => e.area === estado.area && nx >= e.x && nx < e.x + e.w && ny >= e.y && ny < e.y + e.h);
  if (ed && !(ed.puerta.x === nx && ed.puerta.y === ny)) {
    sonar("bloqueo");
    $("#mapa-mensaje").textContent = "🚪 Eso es una pared, tío. Usa la puerta.";
    return;
  }
  estado.posJugador = { x: nx, y: ny };
  estado.dir = dy > 0 ? "abajo" : dy < 0 ? "arriba" : dx > 0 ? "der" : "izq";
  estado.paso = (estado.paso + 1) % 4;
  sonar("paso");
  const cartel = (LETREROS[estado.area] || {})[nx + "," + ny];
  if (cartel) {
    sonar("habla");
    $("#mapa-mensaje").textContent = cartel;
  }
  const obj = estado.objetos.find((o) => o.x === nx && o.y === ny);
  if (obj) {
    estado.objetos = estado.objetos.filter((o) => o !== obj);
    estado.mochila[obj.tipo]++;
    $("#mapa-mensaje").textContent = `✨ ¡Encontraste un ${OBJETO_NOMBRE[obj.tipo]} ${OBJETO_ICONO[obj.tipo]}! Va a la mochila.`;
    sonar("objeto");
    vibrar([30, 40, 30]);
    pintarMapa();
    return;
  }
  const zona = estado.zonas.find((z) => z.celdas.some((c) => c.x === nx && c.y === ny));
  if (zona) {
    if (Math.random() < 0.3) encontrarSalvaje(zona);
    return;
  }
  if (((estado.area === 1 || estado.area === 3) && PRADO.has(nx + "," + ny) || (estado.area === 4 && PRADO4.has(nx + "," + ny))) && Math.random() < 0.1) {
    const ids = Object.keys(MONSTRUOS).filter((id) => !(id in estado.equipo));
    const id = ids[Math.floor(Math.random() * ids.length)];
    if (id) encontrarSalvaje({ id, nivel: 2 + Math.floor(Math.random() * 4), celdas: [{ x: nx, y: ny }] });
    return;
  }
  const puerta = EDIFICIOS.find((e) => e.puerta.x === nx && e.puerta.y === ny);
  if (puerta) {
    pintarMapa();
    sonar("puerta");
    if (puerta.tipo === "tienda") abrirTienda();
    else if (puerta.tipo === "centro") {
      curarEquipo();
      pintarMochila();
      $("#mapa-mensaje").textContent = "🏥 ¡Centro Pokememe! Tu equipo está curadito gratis. ¡Vuelve cuando quieras!";
    } else {
      $("#mapa-mensaje").textContent = "🏠 Casa de Doña Yema: \"Sube de nivel antes de meterte a las zonas oscuras.\"";
    }
    return;
  }
  pintarMapa();
}

function encontrarSalvaje(zona) {
  estado.salvaje = true;
  estado.jefatura = false;
  estado.zonaActiva = zona;
  estado.jugador = estado.equipo[estado.activo];
  estado.jugador.venenoTurnos = 0;
  estado.jugador.cooldownEspecial = 0;
  estado.jugador.ataqueMod = 1;
  estado.jugador.defensaMod = 1;
  prepararRival(instancia(zona.id, zona.nivel));
  prepararJugador();
  estado.turnoBloqueado = false;
  limpiarLog();
  actualizarUI();
  mostrarPantalla("batalla");
  sonar("batalla");
  log("🌿 ¡La maleza se agita… y SALTA algo!");
  log(`¡Es un ${estado.rival.nombre} salvaje (Nv. ${estado.rival.nivel})!`);
  log("¡Derrótalo para ganar PX, o lánzale el Zapato Poké ⚽ para capturarlo!");
  pintarMenu();
}

function salirAlMapa(mensaje) {
  estado.salvaje = false;
  estado.jefatura = false;
  estado.zonaActiva = null;
  estado.turnoBloqueado = false;
  limpiarAnimaciones();
  mostrarPantalla("mapa");
  pintarMapa();
  $("#mapa-mensaje").textContent = mensaje;
}

function entrarMapa() {
  CAMARA_POS = null;
  if (!estado.activo || !estado.equipo[estado.activo]) {
    estado.activo = Object.keys(estado.equipo)[0];
  }
  if (!estado.activo) return;
  estado.area = 1;
  estado.posJugador = { x: 1, y: 3 };
  estado.dir = "abajo";
  estado.paso = 0;
  estado.guardado = {};
  estado.jefatura = false;
  estado.vencidos = {};
  estado.jefeNPC = null;
  estado.jefeGym = null;
  curarEquipo();
  generarZonas(13, PRADO);
  generarObjetos();
  [["19,0", "caramelo"], ["19,9", "pocion"]].forEach(([celda, tipo]) => {
    if (!estado.objetos.some((o) => o.x + "," + o.y === celda)) estado.objetos.push({ x: +celda.split(",")[0], y: +celda.split(",")[1], tipo });
  });
  mostrarPantalla("mapa");
  cerrarTienda();
  pintarMapa();
  $("#mapa-mensaje").textContent = pokedexCompleta()
    ? "🏆 ¡POKÉDEX COMPLETA! Los 8 pokememes son tuyos (sigue peleando por PX si quieres)."
    : `🏛️ PUEBLO BIGATO (arriba-izquierda): tienda 🏪, centro 🏥 y NPCs. Al este esta el PRADO ALTO 🌿 (todos los arbustos juntos) con ${estado.zonas.length} ZONAS OSCURAS 🌑 y objetos sueltos. ¡A explorar!`;
}

$("#btn-jugar").addEventListener("click", () => {
  sonar("menu");
  pintarSelección("cadena");
  mostrarPantalla("elegir");
});
$("#btn-abrir-mochila").addEventListener("click", () => {
  sonar("menu");
  const m = $("#mochila");
  if (m.classList.contains("abierta")) m.classList.remove("abierta");
  else m.classList.add("abierta");
  pintarMochila();
});
$("#btn-mapa").addEventListener("click", () => {
  sonar("menu");
  if (Object.keys(estado.equipo).length === 0) {
    pintarSelección("mapa");
    mostrarPantalla("elegir");
  } else {
    entrarMapa();
  }
});
$("#btn-mapa-titulo").addEventListener("click", () => { sonar("menu"); mostrarPantalla("titulo"); });
$("#btn-revancha").addEventListener("click", () => { sonar("menu"); iniciarBatalla(estado.jugador.id); });
$("#btn-cambiar").addEventListener("click", () => {
  sonar("menu");
  pintarSelección("cadena");
  mostrarPantalla("elegir");
});

const DIRECCIONES = { arriba: [0, -1], abajo: [0, 1], izquierda: [-1, 0], derecha: [1, 0] };
document.querySelectorAll(".dpad-btn").forEach((b) => {
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const d = DIRECCIONES[b.dataset.dir];
    if (d) mover(d[0], d[1]);
  });
});
document.addEventListener("keydown", (e) => {
  if (!$("#pantalla-mapa").classList.contains("activa")) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
  const dir = { arrowup: "arriba", w: "arriba", arrowdown: "abajo", s: "abajo", arrowleft: "izquierda", a: "izquierda", arrowright: "derecha", d: "derecha" }[k];
  if (!dir) return;
  if (e.key.toLowerCase().startsWith("arrow")) e.preventDefault();
  const d = DIRECCIONES[dir];
  mover(d[0], d[1]);
});

document.querySelectorAll("[data-comprar]").forEach((b) => {
  b.addEventListener("click", () => {
    const tipo = b.dataset.comprar;
    if (estado.monedas < PRECIOS[tipo]) {
      sonar("error");
      $("#mapa-mensaje").textContent = "❌ No te alcanza. ¡Gana monedas peleando en las zonas oscuras!";
      return;
    }
    estado.monedas -= PRECIOS[tipo];
    estado.mochila[tipo]++;
    vibrar(25);
    pintarMochila();
    sonar("compra");
    `🛍️ ¡Compraste ${OBJETO_NOMBRE[tipo]}! Te quedan 💰 ${estado.monedas}`;
  });
});
$("#btn-cerrar-tienda").addEventListener("click", cerrarTienda);
document.addEventListener("DOMContentLoaded", pintarSelecciónMini);
pintarSelecciónMini();
activarTactil();

let AUDIO_CTX = null;
function audioCtx() {
  if (!estado.audio) return null;
  try {
    if (!AUDIO_CTX) AUDIO_CTX = new (window.AudioContext || window.webkitAudioContext)();
    if (AUDIO_CTX.state === "suspended") AUDIO_CTX.resume();
    return AUDIO_CTX;
  } catch (e) {
    return null;
  }
}
function tono(freq, dur, tipo = "square", vol = 0.07, cuando = 0, deslizar = null) {
  const actx = audioCtx();
  if (!actx) return;
  try {
    const t0 = actx.currentTime + cuando;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t0);
    if (deslizar) osc.frequency.exponentialRampToValueAtTime(Math.max(30, deslizar), t0 + dur);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch (e) {}
}
function ruido(dur, vol = 0.1, cuando = 0) {
  const actx = audioCtx();
  if (!actx) return;
  try {
    const t0 = actx.currentTime + cuando;
    const tam = Math.max(1, Math.floor(actx.sampleRate * dur));
    const buffer = actx.createBuffer(1, tam, actx.sampleRate);
    const datos = buffer.getChannelData(0);
    for (let i = 0; i < tam; i++) datos[i] = (Math.random() * 2 - 1) * (1 - i / tam);
    const src = actx.createBufferSource();
    const g = actx.createGain();
    g.gain.value = vol;
    src.buffer = buffer;
    src.connect(g);
    g.connect(actx.destination);
    src.start(t0);
  } catch (e) {}
}
function sonar(efecto) {
  if (!estado.audio) return;
  switch (efecto) {
    case "paso": tono(170 + Math.random() * 50, 0.045, "square", 0.02); break;
    case "menu": tono(660, 0.06, "square", 0.05); tono(880, 0.06, "square", 0.04, 0.05); break;
    case "habla": for (let i = 0; i < 3; i++) tono(420 + Math.random() * 260, 0.05, "square", 0.04, i * 0.07); break;
    case "puerta": tono(320, 0.12, "triangle", 0.07, 0, 140); ruido(0.08, 0.04); break;
    case "objeto": tono(880, 0.07, "square", 0.05); tono(1320, 0.1, "square", 0.05, 0.07); break;
    case "compra": tono(988, 0.07, "square", 0.06); tono(1319, 0.12, "square", 0.06, 0.07); break;
    case "monedas": tono(1047, 0.06, "square", 0.05); tono(1568, 0.1, "square", 0.05, 0.06); break;
    case "golpe": ruido(0.12, 0.11); tono(160, 0.1, "sawtooth", 0.07, 0, 70); break;
    case "critico": ruido(0.18, 0.15); tono(220, 0.16, "sawtooth", 0.09, 0, 50); tono(110, 0.2, "square", 0.07, 0.05); break;
    case "fallo": tono(300, 0.12, "triangle", 0.05, 0, 180); break;
    case "inmune": tono(200, 0.09, "triangle", 0.05); tono(200, 0.09, "triangle", 0.04, 0.12); break;
    case "curar": [523, 659, 784, 1047].forEach((f, i) => tono(f, 0.09, "triangle", 0.06, i * 0.07)); break;
    case "veneno": tono(220, 0.25, "sawtooth", 0.06, 0, 90); break;
    case "lanzamiento": tono(400, 0.18, "sine", 0.07, 0, 900); break;
    case "captura": [784, 659, 784, 659].forEach((f, i) => tono(f, 0.1, "square", 0.05, i * 0.14)); break;
    case "capturaOk": [523, 659, 784, 1047, 1319].forEach((f, i) => tono(f, 0.12, "square", 0.06, i * 0.1)); break;
    case "victoria": [523, 523, 523, 659, 784, 1047].forEach((f, i) => tono(f, 0.11, "square", 0.06, i * 0.11)); break;
    case "derrota": [392, 330, 262, 196].forEach((f, i) => tono(f, 0.18, "triangle", 0.07, i * 0.16)); break;
    case "nivel": [659, 784, 988, 1319].forEach((f, i) => tono(f, 0.09, "square", 0.06, i * 0.08)); break;
    case "jefe": [196, 196, 262, 330, 392, 523].forEach((f, i) => tono(f, 0.12, "sawtooth", 0.07, i * 0.12)); break;
    case "medalla": [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tono(f, 0.12, "square", 0.06, i * 0.12)); break;
    case "area": tono(400, 0.2, "sine", 0.06, 0, 800); tono(800, 0.2, "sine", 0.04, 0.1, 400); break;
    case "bloqueo": tono(120, 0.1, "sawtooth", 0.07); ruido(0.06, 0.05); break;
    case "error": tono(180, 0.15, "square", 0.06); tono(140, 0.18, "square", 0.06, 0.15); break;
    case "batalla": [262, 330, 392, 523].forEach((f, i) => tono(f, 0.08, "square", 0.06, i * 0.08)); break;
  }
}
function alternarAudio() {
  estado.audio = !estado.audio;
  try { localStorage.setItem("pokememes-audio", estado.audio ? "on" : "off"); } catch (e) {}
  pintarBotonesAudio();
  if (estado.audio) sonar("menu");
}
function pintarBotonesAudio() {
  document.querySelectorAll(".btn-audio").forEach((b) => {
    b.textContent = estado.audio ? "🔊 SONIDO ON" : "🔇 SONIDO OFF";
  });
}
estado.audio = true;
try { if (localStorage.getItem("pokememes-audio") === "off") estado.audio = false; } catch (e) {}
document.querySelectorAll(".btn-audio").forEach((b) => b.addEventListener("click", alternarAudio));
pintarBotonesAudio();
