(function addVfCameraOverlays() {
    "use strict";

    const calibrations = {"01":{"cam01":{"T":[-0.9999534974732871,-1.2307778763168131e-09,0.009643800648122605,-0.13324950176953806,-0.009643464521598512,-0.008348949911626491,-0.9999186460044607,-0.30754088181618433,8.051683924663496e-05,-0.9999651469103177,0.008348561652491204,-0.37002879821949275],"K":[958.8315,-0.1807,934.9871,962.3082,519.1207],"D":[-0.3121,0.1024,0.00032953,-0.00039793,-0.0158],"size":[1920,1020],"r2max":2.7452850054502025},"cam03":{"T":[-0.9998287608014427,-0.010210157080755415,0.015433786529508064,0.04232492523608697,-0.015228841723035692,-0.019854744273440694,-0.9996868867348472,-0.3157971077846534,0.01051339402984839,-0.9997507398457992,0.019695855496793313,-0.40926170029556563],"K":[1938.34597,0.0,959.5,1937.09807,509.5],"D":[-0.58121,0.43896,0.00764,0.00029,0.0],"size":[1920,1020],"r2max":null},"cam05":{"T":[0.6842090902109125,-0.7291952147824502,0.011500417867694623,-1.5395465681317961,0.012757768318256146,-0.0037992814583245327,-0.9999113984788539,-1.006966761230008,0.729174300301576,0.6842951879114569,0.00670340069892017,0.1800546863486874],"K":[956.1788,-0.0261,942.1158,957.3191,534.9691],"D":[-0.3223,0.1121,0.00013163,-0.0006059,-0.0184],"size":[1920,1020],"r2max":2.616746892152465},"cam06":{"T":[-0.525463591505783,-0.8508081951418305,-0.003664571099697145,1.8241840267540577,0.0071184770899436756,-8.935304239132691e-05,-0.9999746593289022,-0.7826284951626528,0.850786307650613,-0.5254763620711543,0.006103410415620236,0.16190131423087475],"K":[960.1722,0.0,930.9725,961.0462,527.6315],"D":[-0.341,0.1383,-0.00035166,0.00023264,-0.0284],"size":[1920,1020],"r2max":2.175869029111795},"cam07":{"T":[-0.5273318034792174,0.8492717132659491,-0.025665659657904794,-1.8690755215077917,-0.01631569334742189,-0.04032296151382653,-0.999053480513104,-0.7186469604958471,-0.8495027764462861,-0.5264139206186268,0.03512003685899612,0.19905619557731585],"K":[958.7242,0.0,945.0733,959.2743,541.1526],"D":[-0.3242,0.1146,0.0002508,-0.00031052,-0.0195],"size":[1920,1020],"r2max":2.5249699508144756},"cam08":{"T":[0.6132847181908445,0.78984828266435,-0.004641638261802694,1.5564702987688657,-0.009673687973318135,0.0016348837624844403,-0.9999518722999012,-0.9981010001806006,-0.789802680544053,0.6133001039680819,0.008643395060306203,0.02908378057314007],"K":[961.418,-0.688,933.048,961.514,538.496],"D":[-0.3346,0.1279,0.0002404,0.00030117,-0.0239],"size":[1920,1020],"r2max":2.3519589600142154},"cam09":{"T":[0.9998517048167529,0.017026539610460134,-0.0025817288637973246,-0.01018009949500392,-0.003323376135220238,0.04367488712155676,-0.9990402691613501,-0.2594901165541837,-0.016897441998615672,0.9989006963576573,0.04372499594157453,-0.7546411261267323],"K":[957.3874,0.0,957.7912,960.8491,565.3051],"D":[-0.3152,0.1068,1.0109e-05,0.00014344,-0.0174],"size":[1920,1020],"r2max":2.6162969346185365}},"02":{"cam01":{"T":[-0.9999534974732871,-1.2307778763168131e-09,0.009643800648122605,-0.13324950176953806,-0.009643464521598512,-0.008348949911626491,-0.9999186460044607,-0.30754088181618433,8.051683924663496e-05,-0.9999651469103177,0.008348561652491204,-0.37002879821949275],"K":[958.8315,-0.1807,934.9871,962.3082,519.1207],"D":[-0.3121,0.1024,0.00032953,-0.00039793,-0.0158],"size":[1920,1020],"r2max":2.7452850054502025},"cam03":{"T":[-0.9998287608014427,-0.010210157080755415,0.015433786529508064,0.04232492523608697,-0.015228841723035692,-0.019854744273440694,-0.9996868867348472,-0.3157971077846534,0.01051339402984839,-0.9997507398457992,0.019695855496793313,-0.40926170029556563],"K":[1938.34597,0.0,959.5,1937.09807,509.5],"D":[-0.58121,0.43896,0.00764,0.00029,0.0],"size":[1920,1020],"r2max":null},"cam05":{"T":[0.6842090902109125,-0.7291952147824502,0.011500417867694623,-1.5395465681317961,0.012757768318256146,-0.0037992814583245327,-0.9999113984788539,-1.006966761230008,0.729174300301576,0.6842951879114569,0.00670340069892017,0.1800546863486874],"K":[956.1788,-0.0261,942.1158,957.3191,534.9691],"D":[-0.3223,0.1121,0.00013163,-0.0006059,-0.0184],"size":[1920,1020],"r2max":2.616746892152465},"cam06":{"T":[-0.525463591505783,-0.8508081951418305,-0.003664571099697145,1.8241840267540577,0.0071184770899436756,-8.935304239132691e-05,-0.9999746593289022,-0.7826284951626528,0.850786307650613,-0.5254763620711543,0.006103410415620236,0.16190131423087475],"K":[960.1722,0.0,930.9725,961.0462,527.6315],"D":[-0.341,0.1383,-0.00035166,0.00023264,-0.0284],"size":[1920,1020],"r2max":2.175869029111795},"cam07":{"T":[-0.5273318034792174,0.8492717132659491,-0.025665659657904794,-1.8690755215077917,-0.01631569334742189,-0.04032296151382653,-0.999053480513104,-0.7186469604958471,-0.8495027764462861,-0.5264139206186268,0.03512003685899612,0.19905619557731585],"K":[958.7242,0.0,945.0733,959.2743,541.1526],"D":[-0.3242,0.1146,0.0002508,-0.00031052,-0.0195],"size":[1920,1020],"r2max":2.5249699508144756},"cam08":{"T":[0.6132847181908445,0.78984828266435,-0.004641638261802694,1.5564702987688657,-0.009673687973318135,0.0016348837624844403,-0.9999518722999012,-0.9981010001806006,-0.789802680544053,0.6133001039680819,0.008643395060306203,0.02908378057314007],"K":[961.418,-0.688,933.048,961.514,538.496],"D":[-0.3346,0.1279,0.0002404,0.00030117,-0.0239],"size":[1920,1020],"r2max":2.3519589600142154},"cam09":{"T":[0.9998517048167529,0.017026539610460134,-0.0025817288637973246,-0.01018009949500392,-0.003323376135220238,0.04367488712155676,-0.9990402691613501,-0.2594901165541837,-0.016897441998615672,0.9989006963576573,0.04372499594157453,-0.7546411261267323],"K":[957.3874,0.0,957.7912,960.8491,565.3051],"D":[-0.3152,0.1068,1.0109e-05,0.00014344,-0.0174],"size":[1920,1020],"r2max":2.6162969346185365}},"03":{"cam01":{"T":[-0.9999534974732871,-1.2307778763168131e-09,0.009643800648122605,-0.13324950176953806,-0.009643464521598512,-0.008348949911626491,-0.9999186460044607,-0.30754088181618433,8.051683924663496e-05,-0.9999651469103177,0.008348561652491204,-0.37002879821949275],"K":[958.8315,-0.1807,934.9871,962.3082,519.1207],"D":[-0.3121,0.1024,0.00032953,-0.00039793,-0.0158],"size":[1920,1020],"r2max":2.7452850054502025},"cam03":{"T":[-0.9998287608014427,-0.010210157080755415,0.015433786529508064,0.04232492523608697,-0.015228841723035692,-0.019854744273440694,-0.9996868867348472,-0.3157971077846534,0.01051339402984839,-0.9997507398457992,0.019695855496793313,-0.40926170029556563],"K":[1938.34597,0.0,959.5,1937.09807,509.5],"D":[-0.58121,0.43896,0.00764,0.00029,0.0],"size":[1920,1020],"r2max":null},"cam05":{"T":[0.6842090902109125,-0.7291952147824502,0.011500417867694623,-1.5395465681317961,0.012757768318256146,-0.0037992814583245327,-0.9999113984788539,-1.006966761230008,0.729174300301576,0.6842951879114569,0.00670340069892017,0.1800546863486874],"K":[956.1788,-0.0261,942.1158,957.3191,534.9691],"D":[-0.3223,0.1121,0.00013163,-0.0006059,-0.0184],"size":[1920,1020],"r2max":2.616746892152465},"cam06":{"T":[-0.525463591505783,-0.8508081951418305,-0.003664571099697145,1.8241840267540577,0.0071184770899436756,-8.935304239132691e-05,-0.9999746593289022,-0.7826284951626528,0.850786307650613,-0.5254763620711543,0.006103410415620236,0.16190131423087475],"K":[960.1722,0.0,930.9725,961.0462,527.6315],"D":[-0.341,0.1383,-0.00035166,0.00023264,-0.0284],"size":[1920,1020],"r2max":2.175869029111795},"cam07":{"T":[-0.5273318034792174,0.8492717132659491,-0.025665659657904794,-1.8690755215077917,-0.01631569334742189,-0.04032296151382653,-0.999053480513104,-0.7186469604958471,-0.8495027764462861,-0.5264139206186268,0.03512003685899612,0.19905619557731585],"K":[958.7242,0.0,945.0733,959.2743,541.1526],"D":[-0.3242,0.1146,0.0002508,-0.00031052,-0.0195],"size":[1920,1020],"r2max":2.5249699508144756},"cam08":{"T":[0.6132847181908445,0.78984828266435,-0.004641638261802694,1.5564702987688657,-0.009673687973318135,0.0016348837624844403,-0.9999518722999012,-0.9981010001806006,-0.789802680544053,0.6133001039680819,0.008643395060306203,0.02908378057314007],"K":[961.418,-0.688,933.048,961.514,538.496],"D":[-0.3346,0.1279,0.0002404,0.00030117,-0.0239],"size":[1920,1020],"r2max":2.3519589600142154},"cam09":{"T":[0.9998517048167529,0.017026539610460134,-0.0025817288637973246,-0.01018009949500392,-0.003323376135220238,0.04367488712155676,-0.9990402691613501,-0.2594901165541837,-0.016897441998615672,0.9989006963576573,0.04372499594157453,-0.7546411261267323],"K":[957.3874,0.0,957.7912,960.8491,565.3051],"D":[-0.3152,0.1068,1.0109e-05,0.00014344,-0.0174],"size":[1920,1020],"r2max":2.6162969346185365}},"04":{"cam01":{"T":[-0.9999534974732871,-1.2307778763168131e-09,0.009643800648122605,-0.13324950176953806,-0.009643464521598512,-0.008348949911626491,-0.9999186460044607,-0.30754088181618433,8.051683924663496e-05,-0.9999651469103177,0.008348561652491204,-0.37002879821949275],"K":[958.8315,-0.1807,934.9871,962.3082,519.1207],"D":[-0.3121,0.1024,0.00032953,-0.00039793,-0.0158],"size":[1920,1020],"r2max":2.7452850054502025},"cam03":{"T":[-0.9998287608014427,-0.010210157080755415,0.015433786529508064,0.04232492523608697,-0.015228841723035692,-0.019854744273440694,-0.9996868867348472,-0.3157971077846534,0.01051339402984839,-0.9997507398457992,0.019695855496793313,-0.40926170029556563],"K":[1938.34597,0.0,959.5,1937.09807,509.5],"D":[-0.58121,0.43896,0.00764,0.00029,0.0],"size":[1920,1020],"r2max":null},"cam05":{"T":[0.6842090902109125,-0.7291952147824502,0.011500417867694623,-1.5395465681317961,0.012757768318256146,-0.0037992814583245327,-0.9999113984788539,-1.006966761230008,0.729174300301576,0.6842951879114569,0.00670340069892017,0.1800546863486874],"K":[956.1788,-0.0261,942.1158,957.3191,534.9691],"D":[-0.3223,0.1121,0.00013163,-0.0006059,-0.0184],"size":[1920,1020],"r2max":2.616746892152465},"cam06":{"T":[-0.525463591505783,-0.8508081951418305,-0.003664571099697145,1.8241840267540577,0.0071184770899436756,-8.935304239132691e-05,-0.9999746593289022,-0.7826284951626528,0.850786307650613,-0.5254763620711543,0.006103410415620236,0.16190131423087475],"K":[960.1722,0.0,930.9725,961.0462,527.6315],"D":[-0.341,0.1383,-0.00035166,0.00023264,-0.0284],"size":[1920,1020],"r2max":2.175869029111795},"cam07":{"T":[-0.5273318034792174,0.8492717132659491,-0.025665659657904794,-1.8690755215077917,-0.01631569334742189,-0.04032296151382653,-0.999053480513104,-0.7186469604958471,-0.8495027764462861,-0.5264139206186268,0.03512003685899612,0.19905619557731585],"K":[958.7242,0.0,945.0733,959.2743,541.1526],"D":[-0.3242,0.1146,0.0002508,-0.00031052,-0.0195],"size":[1920,1020],"r2max":2.5249699508144756},"cam08":{"T":[0.6132847181908445,0.78984828266435,-0.004641638261802694,1.5564702987688657,-0.009673687973318135,0.0016348837624844403,-0.9999518722999012,-0.9981010001806006,-0.789802680544053,0.6133001039680819,0.008643395060306203,0.02908378057314007],"K":[961.418,-0.688,933.048,961.514,538.496],"D":[-0.3346,0.1279,0.0002404,0.00030117,-0.0239],"size":[1920,1020],"r2max":2.3519589600142154},"cam09":{"T":[0.9998517048167529,0.017026539610460134,-0.0025817288637973246,-0.01018009949500392,-0.003323376135220238,0.04367488712155676,-0.9990402691613501,-0.2594901165541837,-0.016897441998615672,0.9989006963576573,0.04372499594157453,-0.7546411261267323],"K":[957.3874,0.0,957.7912,960.8491,565.3051],"D":[-0.3152,0.1068,1.0109e-05,0.00014344,-0.0174],"size":[1920,1020],"r2max":2.6162969346185365}},"05":{"cam01":{"T":[-0.9999534974732871,-1.2307778763168131e-09,0.009643800648122605,-0.13324950176953806,-0.009643464521598512,-0.008348949911626491,-0.9999186460044607,-0.30754088181618433,8.051683924663496e-05,-0.9999651469103177,0.008348561652491204,-0.37002879821949275],"K":[958.8315,-0.1807,934.9871,962.3082,519.1207],"D":[-0.3121,0.1024,0.00032953,-0.00039793,-0.0158],"size":[1920,1020],"r2max":2.7452850054502025},"cam03":{"T":[-0.9998287608014427,-0.010210157080755415,0.015433786529508064,0.04232492523608697,-0.015228841723035692,-0.019854744273440694,-0.9996868867348472,-0.3157971077846534,0.01051339402984839,-0.9997507398457992,0.019695855496793313,-0.40926170029556563],"K":[1938.34597,0.0,959.5,1937.09807,509.5],"D":[-0.58121,0.43896,0.00764,0.00029,0.0],"size":[1920,1020],"r2max":null},"cam05":{"T":[0.6842090902109125,-0.7291952147824502,0.011500417867694623,-1.5395465681317961,0.012757768318256146,-0.0037992814583245327,-0.9999113984788539,-1.006966761230008,0.729174300301576,0.6842951879114569,0.00670340069892017,0.1800546863486874],"K":[956.1788,-0.0261,942.1158,957.3191,534.9691],"D":[-0.3223,0.1121,0.00013163,-0.0006059,-0.0184],"size":[1920,1020],"r2max":2.616746892152465},"cam06":{"T":[-0.525463591505783,-0.8508081951418305,-0.003664571099697145,1.8241840267540577,0.0071184770899436756,-8.935304239132691e-05,-0.9999746593289022,-0.7826284951626528,0.850786307650613,-0.5254763620711543,0.006103410415620236,0.16190131423087475],"K":[960.1722,0.0,930.9725,961.0462,527.6315],"D":[-0.341,0.1383,-0.00035166,0.00023264,-0.0284],"size":[1920,1020],"r2max":2.175869029111795},"cam07":{"T":[-0.5273318034792174,0.8492717132659491,-0.025665659657904794,-1.8690755215077917,-0.01631569334742189,-0.04032296151382653,-0.999053480513104,-0.7186469604958471,-0.8495027764462861,-0.5264139206186268,0.03512003685899612,0.19905619557731585],"K":[958.7242,0.0,945.0733,959.2743,541.1526],"D":[-0.3242,0.1146,0.0002508,-0.00031052,-0.0195],"size":[1920,1020],"r2max":2.5249699508144756},"cam08":{"T":[0.6132847181908445,0.78984828266435,-0.004641638261802694,1.5564702987688657,-0.009673687973318135,0.0016348837624844403,-0.9999518722999012,-0.9981010001806006,-0.789802680544053,0.6133001039680819,0.008643395060306203,0.02908378057314007],"K":[961.418,-0.688,933.048,961.514,538.496],"D":[-0.3346,0.1279,0.0002404,0.00030117,-0.0239],"size":[1920,1020],"r2max":2.3519589600142154},"cam09":{"T":[0.9998517048167529,0.017026539610460134,-0.0025817288637973246,-0.01018009949500392,-0.003323376135220238,0.04367488712155676,-0.9990402691613501,-0.2594901165541837,-0.016897441998615672,0.9989006963576573,0.04372499594157453,-0.7546411261267323],"K":[957.3874,0.0,957.7912,960.8491,565.3051],"D":[-0.3152,0.1068,1.0109e-05,0.00014344,-0.0174],"size":[1920,1020],"r2max":2.6162969346185365}}};
    const stopKey = Symbol.for("cvat-3d-tools.camera.stop");
    if (globalThis[stopKey]) return;
    const cameraLayersPreference = "cvat-vf-camera-layers";
    const corners = [-.5, .5].flatMap(z => [[.5,-.5], [.5,.5], [-.5,.5], [-.5,-.5]].map(([x,y]) => [x,y,z]));
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const cameras = ".cvat-context-image-wrapper";
    const overlayClass = "cvat-vf-camera-overlay";
    let active = null;

    function route() {
        return location.pathname.match(/^\/tasks\/\d+\/jobs\/\d+\/?$/)?.[0];
    }

    function frameFilename() {
        return document.querySelector(".cvat-player-filename-wrapper")?.textContent.trim();
    }

    const vinFastStamps = {"01":"1616442581800 1616442582799 1616442583800 1616442584800 1616442585800 1616442586799 1616442587800 1616442588800 1616442589800 1616442590799 1616442591800 1616442592800 1616442593800 1616442594799 1616442595799 1616442596800 1616442597799 1616442598799 1616442599800 1616442600800 1616442601800 1616442602800 1616442603799 1616442604800 1616442605800 1616442606800 1616442607799 1616442608801 1616442609800 1616442610799 1616442611800 1616442612800 1616442613800 1616442614799 1616442615799 1616442616800 1616442617800 1616442618799 1616442619800 1616442620799 1616442621799 1616442622800 1616442623800 1616442624799 1616442625800 1616442626800 1616442627800 1616442628800 1616442629799 1616442630800 1616442631800 1616442632799 1616442633800 1616442634799 1616442635799 1616442636800 1616442637800 1616442638799 1616442639800 1616442640800","02":"1616618393500 1616618394500 1616618395501 1616618396500 1616618397499 1616618398500 1616618399500 1616618400500 1616618401499 1616618402500 1616618403501 1616618404499 1616618405499 1616618406500 1616618407500 1616618408499 1616618409499 1616618410500 1616618411500 1616618412500 1616618413499 1616618414500 1616618415500 1616618416500 1616618417499 1616618418500 1616618419501 1616618420499 1616618422000 1616618423000 1616618423999 1616618424999 1616618426000 1616618427000 1616618427999 1616618429001 1616618430000 1616618430999 1616618432000 1616618433000 1616618434000 1616618434999 1616618436000 1616618437000 1616618437999 1616618438999 1616618440000 1616618440999 1616618442000 1616618443500 1616618444499 1616618445499 1616618447000 1616618447999 1616618449001 1616618450000 1616618450999 1616618452000 1616618453001 1616618454000","03":"1616618310000 1616618310999 1616618312000 1616618313000 1616618313999 1616618327499 1616618328500 1616618329500 1616618330500 1616618331500 1616618332500 1616618333501 1616618334499 1616618335499 1616618336500 1616618337500 1616618338499 1616618339500 1616618340499 1616618341499 1616618342500 1616618344500 1616618345500 1616618346499 1616618347499 1616618348500 1616618349499 1616618350500 1616618351501 1616618352500 1616618353499 1616618354500 1616618355500 1616618356499 1616618357499 1616618358500 1616618359499 1616618360500 1616618361501 1616618362499 1616618363499 1616618364500 1616618365500 1616618366499 1616618367499 1616618368500 1616618369500 1616618370500 1616618371500 1616618372499 1616618373499 1616618374499 1616618375499 1616618376500 1616618377500 1616618378499 1616618379499 1616618380500 1616618381500 1616618382500","04":"1616617910499 1616617911499 1616617912500 1616617913500 1616617914999 1616617916000 1616617916999 1616617919000 1616617919999 1616617921000 1616617922000 1616617922999 1616617924000 1616617924999 1616617925999 1616617927000 1616617927999 1616617928999 1616617930000 1616617930999 1616617931999 1616617933000 1616617934000 1616617934999 1616617935999 1616617937001 1616617938000 1616617938999 1616617940000 1616617941000 1616617941999 1616617942999 1616617944000 1616617945000 1616617945999 1616617947000 1616617948000 1616617949000 1616617949999 1616617951001 1616617952000 1616617952999 1616617954000 1616617955000 1616617956000 1616617957001 1616617958000 1616617959000 1616617960000 1616617961000 1616617962000 1616617962999 1616617964000 1616617964998 1616617965999 1616617967000 1616617968000 1616617968999 1616617969999 1616617971000","05":"1616451340300 1616451341299 1616451342300 1616451345299 1616451346300 1616451347301 1616451348300 1616451349299 1616451350299 1616451351298 1616451352300 1616451353301 1616451354300 1616451355300 1616451356300 1616451357301 1616451358300 1616451359299 1616451360300 1616451361300 1616451374799 1616451375799 1616451376800 1616451377799 1616451378800 1616451379800 1616451381299 1616451382300 1616451383300 1616451384799 1616451385799 1616451386800 1616451387800 1616451388799 1616451389800 1616451390800 1616451392300 1616451393299 1616451394300 1616451395301 1616451396300 1616451397300 1616451398300 1616451399301 1616451400300 1616451401299 1616451402300 1616451403299 1616451404300 1616451405300 1616451406299 1616451407299 1616451408300 1616451409300 1616451410299 1616451411299 1616451412300 1616451413298 1616451414300 1616451415301"};
    const vinFastSequences = new Map(Object.entries(vinFastStamps)
        .flatMap(([seq,stamps]) => stamps.split(" ").map(stamp => [stamp,seq])));

    function vinFastSequence(filename) {
        const name = filename?.trim().replace(/\\/g,"/").split("/").pop();
        const labeled = name?.match(/(?:^|[._-])s(0[1-5])f\d+\.pcd$/i);
        const timestamp = name?.match(/(?:^|[._-])(\d{13})(?=[._-])/);
        return labeled?.[1] || vinFastSequences.get(timestamp?.[1]);
    }

    function cameraName(raw) {
        if (!raw) return "";
        const parts = raw.trim().replace(/\\/g,"/").split("/");
        const name = parts.pop().replace(/\.(?:jpe?g|png|webp|bmp|tiff?)$/i,"").toLowerCase();
        const directory = parts.at(-1) || "";
        const numeric = /^(?:cam(?:era)?)[ _-]*0?(\d{1,2})$/i;
        const camera = name.match(numeric) || (/^\d{13}$/.test(name) ? directory.match(numeric) : null);
        return camera ? "cam" + String(Number(camera[1])).padStart(2,"0") : name;
    }

    function edufunCalibrationURL(frame) {
        if (location.origin !== "https://cvat.edufun.ai") return null;
        let base;
        try {
            const configured = localStorage.getItem("cuboidProjection.calibBase") || "/cuboid-calib";
            base = new URL(configured,location.origin);
        } catch { return null; }
        if (base.origin !== location.origin || base.search || base.hash) return null;
        const path = frame.replace(/\\/g,"/").replace(/\.[^/.]+$/,"") + ".json";
        const parts = path.split("/");
        if (parts.some(part => !part || part === "." || part === "..")) return null;
        return base.href.replace(/\/+$/,"") + "/" + parts.map(encodeURIComponent).join("/");
    }

    function matrix(values, lengths) {
        if (!Array.isArray(values)) return null;
        const flat = values.flat();
        return lengths.includes(flat.length) && flat.every(Number.isFinite) ? flat : null;
    }

    function inverseCameraPose(t) {
        return [0,1,2].flatMap(i => {
            const row = [t[i],t[4+i],t[8+i]];
            const translation = -(row[0]*t[3] + row[1]*t[7] + row[2]*t[11]);
            return [...row,translation];
        });
    }

    function radialLimit([k1,k2,,,k3]) {
        const a = 21*k3, b = 10*k2, c = 3*k1;
        const discriminant = b*b - 4*a*c;
        const roots = a ? (discriminant >= 0 ? [(-b-Math.sqrt(discriminant))/(2*a),(-b+Math.sqrt(discriminant))/(2*a)] : []) : (b ? [-c/b] : []);
        const slope = r2 => 1 + r2*(3*k1 + r2*(5*k2 + r2*7*k3));
        const bounds = roots.filter(r2 => r2 > 0 && r2 < 1e4).sort((u,v) => u-v).concat(1e4);
        let low = 0;
        for (let high of bounds) {
            if (slope(high) > 1e-12) { low = high; continue; }
            for (let i = 0; i < 60; i++) {
                const middle = (low+high)/2;
                if (slope(middle) > 1e-12) low = middle;
                else high = middle;
            }
            return low;
        }
        return null;
    }

    function normalizeCalibration(file) {
        const records = file?.calib ?? file?.cameras;
        const globalSize = file?.meta_info?.image_size ?? file?.image_size;
        if (!records || typeof records !== "object" || Array.isArray(records)) {
            throw new Error("JSON cần có mục calib hoặc cameras chứa thông số từng camera.");
        }
        const result = Object.create(null);
        const aliases = [];
        for (const [rawName,raw] of Object.entries(records)) {
            const name = cameraName(rawName);
            const pose = matrix(raw?.cam_to_velo,[12,16]);
            const transform = matrix(raw?.lidar_to_camera ?? raw?.lidar_to_cam ?? raw?.T,[12,16]);
            const T = transform ? transform.slice(0,12) : pose && inverseCameraPose(pose);
            const intrinsic = matrix(raw?.cam_intrinsic ?? raw?.K,[5,9]);
            const K = intrinsic?.length === 9 ? [intrinsic[0],intrinsic[1],intrinsic[2],intrinsic[4],intrinsic[5]] : intrinsic;
            const distortion = raw?.distortion ?? raw?.D ?? [];
            const dimensions = raw?.size ?? raw?.image_size ?? (raw?.width && raw?.height ? [raw.width,raw.height] : globalSize);
            const size = matrix(dimensions,[2]);
            if (!name || result[name] || !T || !K || K[0] <= 0 || K[3] <= 0 ||
                !matrix(distortion,[0,4,5]) || (dimensions != null && (!size || !size.every(value => value > 0)))) {
                throw new Error("Thông số hiệu chuẩn chưa hợp lệ cho " + rawName + ".");
            }
            const D = [...distortion.flat(),0,0,0,0,0].slice(0,5);
            result[name] = {T,K,D,size,r2max:radialLimit(D)};
            if (typeof raw.image === "string") aliases.push([cameraName(raw.image),result[name]]);
        }
        for (const [alias,record] of aliases) if (alias && !result[alias]) result[alias] = record;
        if (!Object.keys(result).length) throw new Error("File hiệu chuẩn chưa có camera.");
        return result;
    }

    function calibrationSettings(group, storeKey, onChange) {
        const bar = group.firstElementChild;
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.textContent = "Hiệu chuẩn";
        toggle.title = "Hiệu chuẩn để chiếu hộp lên ảnh camera";
        toggle.setAttribute("aria-expanded","false");
        toggle.setAttribute("aria-controls","cvat-camera-calibration");
        styleCameraButton(toggle);
        const form = document.createElement("div");
        form.id = "cvat-camera-calibration";
        form.hidden = true;
        Object.assign(form.style, {alignItems:"center",flexWrap:"wrap",gap:"6px 12px",padding:"5px 10px",
            color:"#ecf5ff",borderTop:"1px solid #395267",font:"12px/18px system-ui, sans-serif"});
        toggle.addEventListener("click", () => {
            form.hidden = !form.hidden;
            form.style.display = form.hidden ? "" : "flex";
            toggle.setAttribute("aria-expanded",String(!form.hidden));
        });
        const status = document.createElement("span");
        const message = document.createElement("output");
        message.setAttribute("aria-live","polite");
        message.style.overflowWrap = "anywhere";
        const picker = document.createElement("input");
        picker.type = "file";
        picker.accept = ".json,application/json";
        picker.setAttribute("aria-label","Nạp file hiệu chuẩn camera cho task");
        picker.style.maxWidth = "100%";
        const reset = document.createElement("button");
        reset.type = "button";
        reset.textContent = "Dùng hiệu chuẩn tự động";
        Object.assign(reset.style, {justifySelf:"start",cursor:"pointer",padding:"3px 6px",
            background:"#203647",border:"1px solid #46617a",borderRadius:"4px",color:"#ecf5ff"});
        reset.addEventListener("click", () => {
            try {
                localStorage.removeItem(storeKey);
                message.textContent = "";
            } catch {
                message.textContent = "Bộ nhớ trình duyệt hiện không ghi được.";
            }
            onChange(null);
        });
        picker.addEventListener("change", async () => {
            const file = picker.files[0];
            picker.value = "";
            if (!file) return;
            picker.disabled = reset.disabled = true;
            try {
                const cams = normalizeCalibration(JSON.parse(await file.text()));
                try {
                    localStorage.setItem(storeKey,JSON.stringify({cameras:cams}));
                    message.textContent = "Đã lưu hiệu chuẩn cho task này.";
                } catch {
                    message.textContent = "Đã nạp cho phiên hiện tại.";
                }
                onChange(cams);
            } catch (error) {
                message.textContent = error instanceof SyntaxError ? "File JSON không đọc được." : error.message;
            } finally {
                picker.disabled = reset.disabled = false;
            }
        });
        form.append(status,picker,reset,message);
        bar.append(toggle);
        group.append(form);
        return status;
    }

    function fiberFrom(element) {
        const key = Object.keys(element).find(name => name.startsWith("__reactFiber"));
        return element[key];
    }

    function viewFrom(element) {
        for (let fiber = fiberFrom(element); fiber; fiber = fiber.return) {
            for (let hook = fiber.memoizedState, i = 0; hook && i < 16; hook = hook.next, i++) {
                const state = hook.memoizedState;
                const selected = state?.value;
                const view = state?.canvas?.view ?? state?.canvasInstance?.view ??
                    selected?.canvas?.view ?? selected?.canvasInstance?.view;
                if (view?.views?.perspective?.renderer) return view;
            }
        }
        return null;
    }

    function relatedOffset(tile) {
        for (let fiber = fiberFrom(tile); fiber; fiber = fiber.return) {
            const offset = fiber.memoizedProps?.offset;
            if (Array.isArray(offset)) return offset;
        }
        return null;
    }

    function currentTile(tile) {
        return !relatedOffset(tile)?.[0];
    }

    function project(x, y, z, camera) {
        const {T, K, D, r2max} = camera;
        const depth = T[8]*x + T[9]*y + T[10]*z + T[11];
        if (depth < .3) return null;
        const a = (T[0]*x + T[1]*y + T[2]*z + T[3]) / depth;
        const b = (T[4]*x + T[5]*y + T[6]*z + T[7]) / depth;
        const r2 = a*a + b*b;
        if (r2max !== null && r2 > r2max) return null;
        const [k1,k2,p1,p2,k3] = D;
        const radial = 1 + r2 * (k1 + r2 * (k2 + r2*k3));
        const ad = a*radial + 2*p1*a*b + p2*(r2 + 2*a*a);
        const bd = b*radial + p1*(r2 + 2*b*b) + 2*p2*a*b;
        const u = K[0]*ad + K[1]*bd + K[2];
        const v = K[3]*bd + K[4];
        return Number.isFinite(u) && Number.isFinite(v) ? [u,v] : null;
    }

    function clipSegment(from, to, width, height) {
        const [x,y] = from;
        const dx = to[0] - x, dy = to[1] - y;
        let first = 0, last = 1;
        for (const [p,q] of [[-dx,x], [dx,width-x], [-dy,y], [dy,height-y]]) {
            if (p === 0) {
                if (q < 0) return null;
            } else if (p < 0) {
                first = Math.max(first, q/p);
            } else {
                last = Math.min(last, q/p);
            }
            if (first > last) return null;
        }
        return [x + first*dx,y + first*dy,x + last*dx,y + last*dy];
    }

    function projectBox(box, camera) {
        const [width,height] = camera.size;
        const lines = [];
        let left = width, top = height, right = 0, bottom = 0;
        for (const [first,last] of edges) {
            const a = box.corners[first], b = box.corners[last];
            const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2];
            let previous = null;
            for (let step=0; step<=12; step++) {
                const t = step/12;
                const point = project(a[0]+t*dx, a[1]+t*dy, a[2]+t*dz, camera);
                if (point && previous) {
                    const clipped = clipSegment(previous, point, width, height);
                    if (clipped) {
                        const [x1,y1,x2,y2] = clipped;
                        left = Math.min(left,x1,x2);
                        right = Math.max(right,x1,x2);
                        top = Math.min(top,y1,y2);
                        bottom = Math.max(bottom,y1,y2);
                        lines.push(clipped);
                    }
                }
                previous = point;
            }
        }
        return lines.length ? {...box, lines, rect:[left,top,right,bottom]} : null;
    }

    function readBoxes(view) {
        const drawn = view.drawnObjects;
        const boxes = [];
        const signature = [];
        for (const state of view.model.objects) {
            if (state.shapeType !== "cuboid" || state.hidden || state.outside) continue;
            const mesh = drawn[state.clientID]?.cuboid?.perspective;
            if (!mesh?.visible) continue;
            const id = String(state.clientID);
            const color = state.label.color || "#65e5f8";
            const label = state.label.name;
            mesh.updateWorldMatrix(true,false);
            signature.push([id,color,label,...mesh.matrixWorld.elements].join(","));
            boxes.push({id,color,label,mesh});
        }
        return {boxes, signature:signature.join("|")};
    }

    const boxAxes = [
        {label:"+X",color:"#ff6c68",local:[.65,0,0]},
        {label:"+Y",color:"#6fefa2",local:[0,.65,0]},
        {label:"+Z",color:"#74ccff",local:[0,0,.65]},
    ];

    function frozenBoxes(boxes) {
        return boxes.map(({mesh,...box}) => {
            const vertex = mesh.position.clone();
            const points = corners.map(([x,y,z]) => vertex.set(x,y,z).applyMatrix4(mesh.matrixWorld).toArray());
            const center = vertex.set(0,0,0).applyMatrix4(mesh.matrixWorld).toArray();
            const axisTips = boxAxes.map(({local}) => vertex.set(...local).applyMatrix4(mesh.matrixWorld).toArray());
            return {...box,corners:points,center,axisTips};
        });
    }

    function cameraFor(calibration, name, image) {
        if (!calibration || !Object.hasOwn(calibration,name) || !image?.width || !image.height) return null;
        const camera = calibration[name];
        const size = camera.size || [image.width,image.height];
        const ratio = (image.width/image.height)/(size[0]/size[1]);
        return Math.abs(ratio-1) < .02 ? {...camera,size} : null;
    }

    function cameraCrop([left,top,right,bottom], [width,height]) {
        const fraction = Math.min(1,Math.max(1/8,1.8*(right-left)/width,1.8*(bottom-top)/height));
        const cropWidth = width*fraction, cropHeight = height*fraction;
        const x = Math.max(0,Math.min(width-cropWidth,(left+right-cropWidth)/2));
        const y = Math.max(0,Math.min(height-cropHeight,(top+bottom-cropHeight)/2));
        return [x,y,cropWidth,cropHeight];
    }

    function focusProjection(box, camera) {
        const projection = projectBox(box,camera);
        if (projection) return projection;
        const center = project(...box.center,camera);
        if (!center) return null;
        const [x,y] = center;
        const [width,height] = camera.size;
        return x >= 0 && x <= width && y >= 0 && y <= height ?
            {...box,lines:[],rect:[x,y,x,y],point:true} : null;
    }

    function isCommittedFiber(fiber) {
        let node = fiber;
        while (node.return) {
            let child = node.return.child;
            while (child && child !== node) child = child.sibling;
            if (!child) return false;
            node = node.return;
        }
        return node.stateNode?.current === node;
    }

    function contextImageState(tile) {
        const shown = tile.querySelector(".cvat-context-image-title")?.textContent.trim();
        for (let fiber = fiberFrom(tile); fiber; fiber = fiber.return) {
            if (!Array.isArray(fiber.memoizedProps?.offset)) continue;
            const branches = fiber.alternate && isCommittedFiber(fiber.alternate) ?
                [fiber.alternate,fiber] : [fiber,fiber.alternate];
            for (const branch of branches) {
                for (let hook = branch?.memoizedState; hook; hook = hook.next) {
                    const images = hook.memoizedState;
                    const offset = hook.next?.next;
                    // ContextImage stores the bitmap map, its loading flag, then its camera index.
                    if (!images || typeof images !== "object" || typeof offset?.memoizedState !== "number" ||
                        typeof offset.queue?.dispatch !== "function") continue;
                    const names = Object.keys(images).sort();
                    if (!names.length || !names.every(name => images[name] instanceof ImageBitmap)) continue;
                    // The DOM title identifies the committed selection during a React state swap.
                    const index = shown ? names.indexOf(shown) : offset.memoizedState;
                    if (!shown || index >= 0) return {images,names,index,setIndex:offset.queue.dispatch};
                }
            }
            break;
        }
        return null;
    }

    function matchingCameraNames(context, calibration, box) {
        const matches = [];
        for (const rawName of context.names) {
            const camera = cameraFor(calibration,cameraName(rawName),context.images[rawName]);
            const target = camera && focusProjection(box,camera);
            if (!target) continue;
            const [x0,y0,x1,y1] = target.rect;
            const [width,height] = camera.size;
            const distanceToCenter = Math.hypot((x0+x1)/width-1,(y0+y1)/height-1);
            matches.push({rawName,distanceToCenter,pointOnly:Boolean(target.point)});
        }
        return matches.sort((a,b) => Number(a.pointOnly)-Number(b.pointOnly) || a.distanceToCenter-b.distanceToCenter)
            .map(({rawName}) => rawName);
    }

    function focusCameraOrder(openAngles, ranked, available) {
        const matching = new Set(ranked);
        const openMatches = openAngles.filter(name => matching.has(name));
        return [...new Set([...openMatches,...ranked,...openAngles,...available])].slice(0,openAngles.length);
    }

    function distinctCameraOrder(openAngles, available) {
        const occupied = new Set();
        const unused = available.filter(name => !openAngles.includes(name));
        return openAngles.map(name => {
            if (!name || occupied.has(name)) return unused.shift() ?? name;
            occupied.add(name);
            return name;
        });
    }

    function pixBounds(canvas, photo = canvas) {
        const box = canvas.getBoundingClientRect();
        const scale = Math.min(box.width/photo.width, box.height/photo.height);
        const width = photo.width*scale, height = photo.height*scale;
        return {left:box.left+(box.width-width)/2, top:box.top+(box.height-height)/2, width,height};
    }

    function cameraAxes(box, camera, atX, atY, width, height) {
        const center = project(...box.center,camera);
        if (!center) return [];
        const start = [atX(center[0]),atY(center[1])];
        const {T} = camera;
        return boxAxes.flatMap(({label,color},i) => {
            const delta = box.axisTips[i].map((value,axis) => value-box.center[axis]);
            if (Math.hypot(...delta) < 1e-8) return [];
            const tip = [1,.72,.45,.24].map(length =>
                project(...box.center.map((value,axis) => value+length*delta[axis]),camera)).find(Boolean);
            if (!tip) return [];
            const line = clipSegment(start,[atX(tip[0]),atY(tip[1])],width,height);
            if (!line) return [];
            const toward = delta[0]*T[8] + delta[1]*T[9] + delta[2]*T[10] < 0;
            return [{line,label,color,toward}];
        });
    }

    function drawCameraAxes(ctx, arrows, width, height) {
        const placed = [];
        ctx.save();
        ctx.setLineDash([]);
        ctx.font = "700 10px system-ui, sans-serif";
        ctx.textBaseline = "middle";
        for (const {line:[x0,y0,x1,y1],label,color,toward} of arrows) {
            const dx = x1-x0, dy = y1-y0, length = Math.hypot(dx,dy);
            ctx.strokeStyle = "#142029";
            ctx.fillStyle = color;
            if (length < 2) {
                // A nearly head-on axis collapses to a point in the image.
                ctx.beginPath();
                ctx.arc(x1,y1,4,0,2*Math.PI);
                ctx.fillStyle = "#142029";
                ctx.fill();
                ctx.strokeStyle = color;
                ctx.lineWidth = 1.5;
                ctx.stroke();
                ctx.beginPath();
                if (toward) {
                    ctx.arc(x1,y1,1.2,0,2*Math.PI);
                    ctx.fillStyle = color;
                    ctx.fill();
                } else {
                    ctx.moveTo(x1-1.5,y1-1.5); ctx.lineTo(x1+1.5,y1+1.5);
                    ctx.moveTo(x1-1.5,y1+1.5); ctx.lineTo(x1+1.5,y1-1.5);
                    ctx.stroke();
                }
            } else {
                const ux = dx/length, uy = dy/length;
                const head = Math.min(6,length*.65), half = head*.57;
                ctx.beginPath();
                ctx.moveTo(x0,y0); ctx.lineTo(x1,y1);
                ctx.lineWidth = 4.25;
                ctx.stroke();
                ctx.lineWidth = 2;
                ctx.strokeStyle = color;
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x1,y1);
                ctx.lineTo(x1-head*ux-half*uy,y1-head*uy+half*ux);
                ctx.lineTo(x1-head*ux+half*uy,y1-head*uy-half*ux);
                ctx.closePath();
                ctx.strokeStyle = "#142029";
                ctx.lineWidth = 1.5;
                ctx.stroke();
                ctx.fill();
            }
            const w = ctx.measureText(label).width+8, h = 14;
            const clamp = (value,max) => Math.max(0,Math.min(value,max));
            const side = dx < 0 ? -1 : 1, vertical = dy < 0 ? -1 : 1;
            const candidates = [[side,vertical],[side,-vertical],[-side,vertical],[-side,-vertical]].map(([u,v]) =>
                [clamp(x1+(u<0 ? -w-5 : 5),width-w),clamp(y1+(v<0 ? -h-4 : 4),height-h)]);
            const [x,y] = candidates.find(([u,v]) => placed.every(([a,b,l]) =>
                u+w+2 <= a || a+l+2 <= u || v+h+2 <= b || b+h+2 <= v)) || candidates[0];
            placed.push([x,y,w]);
            ctx.fillStyle = "#142029";
            ctx.fillRect(x,y,w,h);
            ctx.fillStyle = color;
            ctx.fillText(label,x+4,y+h/2);
        }
        ctx.restore();
    }

    function showCamera(overlay, image, photo, camera, projected, layers, selected, focus, preview) {
        const bounds = pixBounds(image,photo);
        if (!bounds.width || !bounds.height) {
            overlay.hidden = true;
            return false;
        }
        const parent = overlay.offsetParent?.getBoundingClientRect() || image.parentElement.getBoundingClientRect();
        const {width,height} = bounds;
        Object.assign(overlay.style, {
            left:(bounds.left-parent.left)+"px", top:(bounds.top-parent.top)+"px", width:width+"px", height:height+"px",
        });
        const scale = Math.min(2,window.devicePixelRatio || 1);
        const pixelWidth = Math.max(1,Math.round(width*scale)), pixelHeight = Math.max(1,Math.round(height*scale));
        if (overlay.width !== pixelWidth) overlay.width = pixelWidth;
        if (overlay.height !== pixelHeight) overlay.height = pixelHeight;
        const ctx = overlay.getContext("2d");
        ctx.setTransform(pixelWidth/width,0,0,pixelHeight/height,0,0);
        ctx.clearRect(0,0,width,height);
        const size = camera?.size || [photo.width,photo.height];
        const [cameraWidth,cameraHeight] = size;
        const [x,y,cropWidth,cropHeight] = focus ? cameraCrop(focus.rect,size) : [0,0,cameraWidth,cameraHeight];
        if (focus || preview) {
            const ix = photo.width/cameraWidth, iy = photo.height/cameraHeight;
            ctx.drawImage(photo,x*ix,y*iy,cropWidth*ix,cropHeight*iy,0,0,width,height);
        }
        if (!camera) return true;
        const sx = width/cropWidth, sy = height/cropHeight;
        const atX = value => (value-x)*sx;
        const atY = value => (value-y)*sy;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        for (const box of focus ? [focus] : projected) {
            const emphasized = box.id === selected;
            const [x0,y0,x1,y1] = box.rect;
            const measurement = focus && boxRange(box);
            if (layers.rectangle && box.point) {
                const cx = atX((x0+x1)/2), cy = atY((y0+y1)/2);
                ctx.beginPath();
                ctx.moveTo(cx-6,cy); ctx.lineTo(cx+6,cy);
                ctx.moveTo(cx,cy-6); ctx.lineTo(cx,cy+6);
                ctx.lineWidth = 4; ctx.strokeStyle = "#17232c"; ctx.stroke();
                ctx.lineWidth = 2; ctx.strokeStyle = measurement.color; ctx.stroke();
            } else if (layers.rectangle) {
                ctx.setLineDash([4,3]);
                ctx.lineWidth = emphasized ? 2.1 : 1.35;
                ctx.strokeStyle = measurement ? measurement.color : emphasized ? "#ffffff" : "#ffdd80";
                ctx.shadowColor = "#12151b";
                ctx.shadowBlur = 2;
                ctx.strokeRect(atX(x0),atY(y0),Math.max(.7,(x1-x0)*sx),Math.max(.7,(y1-y0)*sy));
                ctx.shadowBlur = 0;
            }
            if (layers.wireframe && box.lines.length) {
                ctx.setLineDash([]);
                ctx.beginPath();
                for (const [a,b,c,d] of box.lines) {
                    ctx.moveTo(atX(a),atY(b));
                    ctx.lineTo(atX(c),atY(d));
                }
                ctx.strokeStyle = "rgba(12,16,23,.78)";
                ctx.lineWidth = emphasized ? 3.3 : 2.6;
                ctx.stroke();
                ctx.strokeStyle = box.color;
                ctx.lineWidth = emphasized ? 2.2 : 1.35;
                ctx.stroke();
            }
            if (emphasized && width >= 120 && height >= 22) {
                ctx.font = "600 11px system-ui, sans-serif";
                const text = focus ? focusLabel(box) + " · " + measurement.text : box.label;
                const size = Math.min(width,ctx.measureText(text).width+10);
                const px = Math.min(width-size,Math.max(0,atX(x0)));
                const py = Math.min(height-15,Math.max(0,atY(y0)-16));
                ctx.fillStyle = "rgba(16,23,33,.92)";
                ctx.fillRect(px,py,size,15);
                ctx.textBaseline = "top";
                ctx.fillStyle = "#ffffff";
                ctx.fillText(text,px+5,py+1.5,size-9);
            }
        }
        if (focus && width >= 45 && height >= 28) {
            drawCameraAxes(ctx,cameraAxes(focus,camera,atX,atY,width,height),width,height);
        }
        return true;
    }

    function preferences() {
        try {
            const saved = JSON.parse(localStorage.getItem(cameraLayersPreference));
            return {wireframe:saved?.wireframe !== false, rectangle:saved?.rectangle !== false};
        } catch {
            return {wireframe:true,rectangle:true};
        }
    }

    function styleCameraButton(element) {
        Object.assign(element.style, {
            background:"#14232e",color:"#ecf5ff",border:"1px solid #46617a",borderRadius:"4px",
            font:"600 11px/16px system-ui, sans-serif",padding:"2px 7px",cursor:"pointer",
        });
    }

    const rangeBands = [
        {radius:10,color:"#6ce1bb",label:"≤10 m"},
        {radius:30,color:"#68c8ff",label:"10–30 m"},
        {radius:50,color:"#ffc66f",label:"30–50 m"},
    ];
    const outsideBand = {color:"#e0e5ed",label:"Ngoài 50 m"};
    const rangeNumber = new Intl.NumberFormat("vi-VN",{minimumFractionDigits:1,maximumFractionDigits:1});
    const rangePreference = "cvat-lidar-range-rings";

    function boxRange(box) {
        const distance = Math.hypot(box.center[0],box.center[1]);
        const band = rangeBands.find(({radius}) => distance <= radius) || outsideBand;
        return {...band,distance,text:rangeNumber.format(distance) + " m"};
    }

    function ringPoints(radius) {
        const point = index => [radius*Math.cos(index*2*Math.PI/120),radius*Math.sin(index*2*Math.PI/120),0];
        return Array.from({length:120},(_,i) => [...point(i),...point(i+1)]).flat();
    }

    function rangeLine(axes, vertices, color, name) {
        const line = axes.clone(false);
        const Position = axes.geometry.getAttribute("position").constructor;
        line.geometry = new axes.geometry.constructor();
        line.geometry.setAttribute("position",new Position(new Float32Array(vertices),3));
        line.material = axes.material.clone();
        line.material.color.set(color);
        line.material.vertexColors = false;
        line.material.transparent = true;
        line.material.opacity = .92;
        line.material.depthWrite = false;
        line.material.depthTest = false;
        line.name = name;
        line.position.set(0,0,0);
        line.renderOrder = 5;
        line.frustumCulled = false;
        line.raycast = () => {};
        return line;
    }

    function rangeGuide(view, toolbar) {
        let template = null, guides = [], previousBox = null;
        const dispose = () => {
            for (const {rings,outline} of guides) {
                for (const line of [...rings,outline]) {
                    line.removeFromParent();
                    line.geometry.dispose();
                    line.material.dispose();
                }
            }
            guides = [];
        };
        function update(enabled, box) {
            const perspective = view.views.perspective.scene;
            const axes = perspective.children.find(object => object.type === "AxesHelper" && !object.name.startsWith("cvat-lidar-range-"));
            if (axes !== template) {
                dispose();
                template = axes;
                previousBox = null;
            }
            if (enabled && axes && !guides.length) {
                const scenes = [perspective,view.views.top?.scene].filter(Boolean);
                guides = scenes.map(scene => {
                    const rings = rangeBands.map(({radius,color}) => rangeLine(axes,ringPoints(radius),color,"cvat-lidar-range-" + radius));
                    const outline = rangeLine(axes,new Float32Array(30),"#ffffff","cvat-lidar-range-target");
                    outline.renderOrder = 6;
                    scene.add(...rings,outline);
                    return {rings,outline};
                });
            }
            const ground = Number(toolbar.querySelector(".cvat-lidar-display-control")?.dataset.ground ?? 0);
            const z = (Number.isFinite(ground) ? ground : 0) + .01;
            const show = Boolean(enabled && axes);
            const targetChanged = Boolean(show && box && box !== previousBox);
            let shape;
            let color;
            if (targetChanged) {
                const [x,y] = box.center;
                const footprint = box.corners.slice(0,4).map(([u,v]) => [u,v,0]);
                shape = [0,0,0,x,y,0,...footprint.flatMap((point,i) => [...point,...footprint[(i+1)%4]])];
                color = boxRange(box).color;
            }
            let dirty = targetChanged;
            for (const {rings,outline} of guides) {
                for (const ring of rings) {
                    dirty ||= ring.visible !== show || ring.position.z !== z;
                    ring.visible = show;
                    ring.position.z = z;
                }
                const showBox = show && Boolean(box);
                dirty ||= outline.visible !== showBox || outline.position.z !== z;
                outline.visible = showBox;
                outline.position.z = z;
                if (targetChanged) {
                    const position = outline.geometry.getAttribute("position");
                    position.array.set(shape);
                    position.needsUpdate = true;
                    outline.material.color.set(color);
                }
            }
            previousBox = show ? box : null;
            if (dirty) view.render();
        }
        return {update,dispose};
    }

    function focusLabel(box) {
        return box.label + " #" + box.id;
    }

    function controls(toolbar, onChange, onReset) {
        const group = document.createElement("div");
        group.className = "cvat-vf-camera-layers";
        Object.assign(group.style, {flex:"1 1 460px",minWidth:"0",background:"#14232e",lineHeight:"normal",borderTop:"1px solid #395267"});
        const bar = document.createElement("div");
        Object.assign(bar.style, {
            display:"flex",alignItems:"center",flexWrap:"wrap",gap:"5px",padding:"3px 10px",
        });
        group.append(bar);
        const label = document.createElement("span");
        label.textContent = "Camera";
        Object.assign(label.style, {
            color:"#dceafa", background:"#101b26", borderRadius:"4px", padding:"2px 7px",
            font:"600 11px/16px system-ui, sans-serif",
        });
        bar.append(label);
        const layers = preferences();
        let ringsOn = true;
        try { ringsOn = localStorage.getItem(rangePreference) !== "off"; } catch {}
        const ringsToggle = document.createElement("button");
        ringsToggle.type = "button";
        ringsToggle.textContent = "Vòng cự ly";
        ringsToggle.title = "Vòng 10 m, 30 m và 50 m tính từ gốc LiDAR";
        styleCameraButton(ringsToggle);
        const rangeLegend = document.createElement("span");
        Object.assign(rangeLegend.style, {alignItems:"center",gap:"7px",whiteSpace:"nowrap",padding:"0 2px"});
        for (const {radius,color} of rangeBands) {
            const entry = document.createElement("span");
            entry.textContent = radius + " m";
            Object.assign(entry.style,{color,borderBottom:"2px solid " + color,font:"600 11px/15px system-ui, sans-serif"});
            rangeLegend.append(entry);
        }
        const updateRings = () => {
            ringsToggle.setAttribute("aria-pressed",String(ringsOn));
            ringsToggle.style.background = ringsOn ? "#224562" : "#14232e";
            ringsToggle.style.borderColor = ringsOn ? "#78b9ed" : "#46617a";
            rangeLegend.style.display = ringsOn ? "flex" : "none";
        };
        ringsToggle.addEventListener("click",() => {
            ringsOn = !ringsOn;
            try { localStorage.setItem(rangePreference,ringsOn ? "on" : "off"); } catch {}
            updateRings();
            onChange();
        });
        updateRings();
        const button = (key, text, hint) => {
            const element = document.createElement("button");
            element.type = "button";
            element.textContent = text;
            element.title = hint;
            styleCameraButton(element);
            const update = () => {
                element.setAttribute("aria-pressed", String(layers[key]));
                element.style.background = layers[key] ? "#224562" : "#14232e";
                element.style.borderColor = layers[key] ? "#78b9ed" : "#46617a";
            };
            element.addEventListener("click", () => {
                layers[key] = !layers[key];
                try { localStorage.setItem(cameraLayersPreference,JSON.stringify(layers)); } catch {}
                update();
                onChange();
            });
            update();
            bar.append(element);
        };
        button("wireframe","Khung 3D","Vẽ các cạnh của cuboid 3D trực tiếp trên ảnh camera");
        button("rectangle","Hộp 2D","Vẽ hình chữ nhật bao ngoài hình chiếu cuboid trên ảnh camera");
        const reset = document.createElement("button");
        styleCameraButton(reset);
        reset.type = "button";
        reset.textContent = "Toàn cảnh";
        reset.title = "Trả ảnh camera về toàn cảnh";
        reset.hidden = true;
        reset.addEventListener("click",onReset);
        bar.append(reset,ringsToggle,rangeLegend);
        const focusStatus = document.createElement("span");
        focusStatus.className = "cvat-camera-zoom-status";
        focusStatus.setAttribute("role","status");
        Object.assign(focusStatus.style, {color:"#bcf0ff",padding:"2px 4px",font:"600 11px/16px system-ui, sans-serif"});
        focusStatus.hidden = true;
        const layerStatus = document.createElement("span");
        layerStatus.className = "cvat-camera-projection-status";
        layerStatus.setAttribute("role","status");
        Object.assign(layerStatus.style,{color:"#ffe6ab",padding:"2px 4px",font:"600 11px/16px system-ui, sans-serif"});
        layerStatus.hidden = true;
        const style = document.createElement("style");
        style.textContent = ".cvat-context-image-header:has(> .cvat-context-image-title[data-cvat-zoom-label]) {\n    background: #17384b;\n    box-shadow: inset 0 -2px #61cff4;\n    color: #e3f7ff;\n}\n.cvat-context-image-title[data-cvat-zoom-label] { display: flex; align-items: center; justify-content: center; gap: 6px; }\n.cvat-context-image-title[data-cvat-zoom-label] > span.ant-typography { color: #e3f7ff; flex: 0 0 auto; }\n.cvat-context-image-title[data-cvat-zoom-label]::after {\n    content: attr(data-cvat-zoom-label);\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    color: #f2fbff;\n    background: #20536b;\n    font: 600 11px/16px system-ui, sans-serif;\n    padding: 1px 5px;\n    border-radius: 3px;\n}";
        style.textContent += "\n.cvat-context-image-title[data-cvat-camera-view] { display: flex; align-items: center; justify-content: center; gap: 6px; }\n.cvat-context-image-title[data-cvat-camera-view] > * { display: none; }\n.cvat-context-image-wrapper > canvas[data-cvat-camera-preview] { visibility: hidden; }\n.cvat-context-image-title[data-cvat-camera-view]::before {\n    content: attr(data-cvat-camera-view);\n    color: inherit;\n    font: 600 12px/16px system-ui, sans-serif;\n    white-space: nowrap;\n}";
        style.textContent += "\n.cvat-context-image-wrapper[data-cvat-edufun-projection] > canvas.cvat-cuboid-projection-overlay { visibility: hidden; }";
        group.append(style);
        toolbar.append(group);
        return {group,layers,reset,focusStatus,layerStatus,cameraLabel:label,ringsEnabled:() => ringsOn};
    }

    function attach(task, host, toolbar, view) {
        const tiles = new Map();
        const projections = new Map();
        const edufunCalibrations = new Map();
        let nativeProjectionTiles = new Set();
        let previousCalibration = null;
        let previousFrame = "", lastSignature = "", boxes = [];
        let focus = null;
        let ranking = null;
        const guide = rangeGuide(view,toolbar);
        const storeKey = "cvat-camera-calibration:" + task.split("/")[2];
        let custom = null;
        try {
            const saved = localStorage.getItem(storeKey);
            if (saved) custom = normalizeCalibration(JSON.parse(saved));
        } catch {}
        const {group,layers,reset,focusStatus,layerStatus,cameraLabel,ringsEnabled} = controls(toolbar,render,resetFocus);
        const status = calibrationSettings(group,storeKey,calibration => {
            custom = calibration;
            projections.clear();
            for (const state of tiles.values()) state.key = "";
            render();
        });

        group.firstElementChild.append(focusStatus,layerStatus);

        function projectionStatus(text) {
            if (layerStatus.textContent !== text) layerStatus.textContent = text;
            layerStatus.hidden = !text;
        }

        function reportFocus(text) {
            if (focusStatus.textContent !== text) focusStatus.textContent = text;
            focusStatus.hidden = !text;
        }

        function edufunCalibration(frame) {
            const url = edufunCalibrationURL(frame);
            if (!url) return null;
            if (!edufunCalibrations.has(url)) {
                const entry = {loading:true,data:null};
                edufunCalibrations.set(url,entry);
                fetch(url,{credentials:"omit"}).then(response => response.ok ? response.json() : null)
                    .then(data => { if (data) entry.data = normalizeCalibration(data); })
                    .catch(() => {}).finally(() => { entry.loading = false; });
            }
            return edufunCalibrations.get(url);
        }

        function updateNativeProjections(views) {
            if (location.origin !== "https://cvat.edufun.ai") return;
            const next = new Set(views.filter(({camera,preview}) => camera || preview).map(({tile}) => tile));
            for (const tile of nativeProjectionTiles) if (!next.has(tile)) tile.removeAttribute("data-cvat-edufun-projection");
            for (const tile of next) if (!nativeProjectionTiles.has(tile)) tile.setAttribute("data-cvat-edufun-projection","");
            nativeProjectionTiles = next;
        }

        function describe(value) {
            if (status.textContent !== value) status.textContent = value;
        }

        function markTile(state, title, label, previewName = "", hiddenImage = null) {
            if (state.hiddenImage !== hiddenImage) {
                state.hiddenImage?.removeAttribute("data-cvat-camera-preview");
                if (hiddenImage) hiddenImage.setAttribute("data-cvat-camera-preview","");
                state.hiddenImage = hiddenImage;
            }
            if (state.title !== title) {
                state.title?.removeAttribute("data-cvat-zoom-label");
                state.title?.removeAttribute("data-cvat-camera-view");
            }
            state.title = title;
            if (!title) return;
            for (const [key,value] of [["cvatZoomLabel",label],["cvatCameraView",previewName]]) {
                if (value && title.dataset[key] !== value) title.dataset[key] = value;
                else if (!value && title.dataset[key] !== undefined) delete title.dataset[key];
            }
        }

        function cameraSlots(currentTiles) {
            return currentTiles.flatMap(tile => {
                const context = contextImageState(tile);
                if (!context || tile.querySelector(".ant-spin-spinning")) return [];
                const rawName = context.names[context.index] || "";
                const item = tile.closest(".cvat-canvas-grid-item") || tile;
                const bounds = item.getBoundingClientRect();
                if (!bounds.width || !bounds.height) return [];
                const transform = item.style.transform;
                const target = /^translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)$/.exec(transform);
                const [left,top] = target ? target.slice(1).map(Number) : [bounds.left,bounds.top];
                return [{tile,context,rawName,top,left}];
            }).sort((a,b) => Math.round(a.top)-Math.round(b.top) || a.left-b.left);
        }

        function deduplicateCameras(slots, gallery) {
            const ordered = distinctCameraOrder(slots.map(slot => slot.rawName),gallery.names);
            let changed = false;
            slots.forEach(({context,rawName},index) => {
                const name = ordered[index];
                if (name === rawName) return;
                const cameraIndex = context.names.indexOf(name);
                if (cameraIndex < 0) return;
                context.setIndex(cameraIndex);
                changed = true;
            });
            return changed;
        }

        function previewCameras(slots, gallery, calibration, box) {
            if (!slots.length || !gallery || !calibration || !box) return new Map();
            if (!ranking || ranking.images !== gallery.images || ranking.box !== box || ranking.calibration !== calibration) {
                ranking = {images:gallery.images,box,calibration,names:matchingCameraNames(gallery,calibration,box)};
            }
            if (!ranking.names.length) return new Map();
            const ordered = focusCameraOrder(slots.map(slot => slot.rawName),ranking.names,gallery.names);
            return new Map(slots.map(({tile},index) => [tile,ordered[index]]));
        }

        function resetFocus() {
            if (!focus) return;
            focus = null;
            reset.hidden = true;
            render();
        }

        function onDoubleClicked(event) {
            const {imageID,isFrameUpdating,image} = view.model.data;
            const id = event.detail?.clientID;
            if (!Number.isInteger(id) || !image || isFrameUpdating) return;
            focus = {id:String(id),imageID};
            reset.hidden = false;
            render();
        }

        function blank(text = "") {
            for (const state of tiles.values()) {
                state.overlay.hidden = true;
                markTile(state,null,"");
            }
            reportFocus(text);
            projectionStatus("");
            updateNativeProjections([]);
        }

        function render() {
            if (document.hidden) return;
            for (const [tile,state] of tiles) {
                if (!tile.isConnected) {
                    markTile(state,null,"");
                    state.overlay.remove();
                    tiles.delete(tile);
                }
            }
            const frame = frameFilename();
            const index = document.querySelector(".cvat-player-frame-selector input");
            const model = view.model.data;
            if (focus && focus.imageID !== model.imageID) {
                focus = null;
                reset.hidden = true;
            }
            if (!focus) ranking = null;
            if (!frame || model.isFrameUpdating || !model.image || (index && Number(index.value) !== model.imageID)) {
                guide.update(false,null);
                blank();
                return;
            }
            const currentTiles = [...document.querySelectorAll(cameras)].filter(currentTile);
            const fromEdufun = !custom && currentTiles.length ? edufunCalibration(frame) : null;
            const calibration = custom || fromEdufun?.data || (fromEdufun?.loading ? null : calibrations[vinFastSequence(frame)]);
            if (calibration !== previousCalibration) {
                previousCalibration = calibration;
                projections.clear();
                for (const state of tiles.values()) state.key = "";
            }
            const slots = cameraSlots(currentTiles);
            const gallery = slots[0]?.context;
            if (gallery && deduplicateCameras(slots,gallery)) {
                blank();
                return;
            }
            const layersShown = layers.wireframe || layers.rectangle;
            if (focus || (calibration && currentTiles.length && layersShown)) {
                const {boxes:current,signature} = readBoxes(view);
                if (frame !== previousFrame || signature !== lastSignature) {
                    boxes = frozenBoxes(current);
                    projections.clear();
                    previousFrame = frame;
                    lastSignature = signature;
                }
            }
            const focusedBox = focus && boxes.find(box => box.id === focus.id);
            const measurement = focusedBox && boxRange(focusedBox);
            guide.update(ringsEnabled(),focusedBox);
            const distanceText = focusedBox ? focusLabel(focusedBox) + " · " + measurement.text + " · " + measurement.label : "";
            const previews = previewCameras(slots,gallery,calibration,focusedBox);
            const views = [];
            for (const tile of currentTiles) {
                const title = tile.querySelector(".cvat-context-image-title");
                const nativeAngle = title?.textContent.trim();
                const rawName = previews.get(tile) || nativeAngle;
                const name = cameraName(rawName);
                const image = tile.querySelector(":scope > canvas:not(."+overlayClass+"):not(.cvat-cuboid-projection-overlay)");
                if (!name || !image?.width || !image.height || tile.querySelector(".ant-spin-spinning")) continue;
                const photo = gallery?.images[rawName] || image;
                const camera = cameraFor(calibration,name,photo);
                const preview = rawName !== nativeAngle;
                views.push({tile,title,name,image,photo,camera,preview});
            }
            const shown = new Set(views.map(({name}) => name)).size;
            const total = gallery?.names.length;
            const cameraCount = total ? "Camera " + shown + "/" + total : "Camera";
            if (cameraLabel.textContent !== cameraCount) {
                cameraLabel.textContent = cameraCount;
                cameraLabel.title = total ? shown + " góc đang mở · " + total + " ảnh camera liên kết" : "";
            }
            const ready = views.filter(({camera}) => camera).length;
            updateNativeProjections(views);
            const calibrationSource = custom ? "Hiệu chuẩn đã nạp" : fromEdufun?.data ? "Hiệu chuẩn Edufun" : "Hiệu chuẩn VinFast";
            let projectedCount = 0;
            if (!views.length) describe("Frame này chưa có ảnh camera liên kết đang mở.");
            else if (!ready) describe("Chọn file JSON có tên camera và thông số khớp với ảnh.");
            else describe(calibrationSource + " · " + ready + "/" + views.length + " camera đang mở.");

            const visibleTiles = new Set(views.filter(({camera,preview}) => preview || (camera && (focus || layersShown))).map(({tile}) => tile));
            for (const [tile,state] of tiles) {
                if (!visibleTiles.has(tile)) {
                    state.overlay.hidden = true;
                    markTile(state,null,"");
                }
            }
            const selected = focusedBox?.id || String(model.activeElement?.clientID ?? "");
            const zoomedCameras = new Set();
            for (const {tile,title,name,image,photo,camera,preview} of views) {
                if (!visibleTiles.has(tile)) continue;
                const projectionKey = camera ? name + ":" + camera.size.join("x") : name;
                if (camera && !projections.has(projectionKey)) {
                    projections.set(projectionKey,boxes.map(box => projectBox(box,camera)).filter(Boolean));
                }
                const projected = projections.get(projectionKey) || [];
                projectedCount += projected.length;
                const target = camera && focusedBox &&
                    (projected.find(box => box.id === focusedBox.id) || focusProjection(focusedBox,camera));
                const bounds = pixBounds(image,photo);
                const zoomed = Boolean(target && bounds.width && bounds.height);
                if (zoomed) zoomedCameras.add(name);
                let state = tiles.get(tile);
                if (!state || !state.overlay.isConnected) {
                    const overlay = document.createElement("canvas");
                    overlay.className = overlayClass;
                    overlay.setAttribute("aria-hidden","true");
                    Object.assign(overlay.style, {
                        position:"absolute", margin:"0", padding:"0", transform:"none",
                        objectFit:"fill", pointerEvents:"none", zIndex:"1",
                    });
                    tile.append(overlay);
                    state = {overlay,key:""};
                    tiles.set(tile,state);
                }
                markTile(state,title,zoomed ? "Zoom · " + focusLabel(target) + " · " + measurement.text : "",
                    preview ? name : "",preview && bounds.width && bounds.height ? image : null);
                const key = [frame,projectionKey,lastSignature,bounds.left,bounds.top,bounds.width,bounds.height,
                    layers.wireframe,layers.rectangle,selected,target?.id,preview,window.devicePixelRatio].join("|");
                if (state.key === key && state.photo === photo && !state.overlay.hidden) continue;
                state.key = key;
                state.photo = photo;
                state.overlay.hidden = false;
                if (showCamera(state.overlay,image,photo,camera,projected,layers,selected,target,preview)) {
                    state.overlay.dataset.frame = frame;
                    state.overlay.dataset.camera = name;
                    const visibleCount = target ? Number(!target.point) : projected.length;
                    state.overlay.dataset.wireframes = String(layers.wireframe ? visibleCount : 0);
                    state.overlay.dataset.rectangles = String(layers.rectangle ? visibleCount : 0);
                    if (target) state.overlay.dataset.focus = target.id;
                    else delete state.overlay.dataset.focus;
                }
            }
            let hint = "";
            if (layersShown) {
                if (!views.length && !currentTiles.length) hint = "Cần ảnh camera liên kết";
                else if (views.length && fromEdufun?.loading) hint = "Đang lấy hiệu chuẩn Edufun…";
                else if (views.length && !calibration) hint = "Cần hiệu chuẩn camera";
                else if (views.length && !ready) hint = "Hiệu chuẩn chưa khớp ảnh";
                else if (ready && !boxes.length) hint = "Frame chưa có box 3D";
                else if (ready && !projectedCount && !zoomedCameras.size) hint = "Chưa có box trong góc đang mở";
            }
            projectionStatus(hint);
            reportFocus(zoomedCameras.size ?
                "Đang zoom " + distanceText + " · " + [...zoomedCameras].join(", ") : distanceText);
        }

        const {renderer,rayCaster} = view.views.perspective;
        const perspective = renderer.domElement;
        function updateClickRay(event) {
            const {left,top,width,height} = perspective.getBoundingClientRect();
            if (event.button === 0 && width && height) {
                rayCaster.mouseVector.set(2*(event.clientX-left)/width-1,1-2*(event.clientY-top)/height);
            }
        }
        perspective.addEventListener("dblclick",updateClickRay,true);
        perspective.addEventListener("canvas.doubleclicked",onDoubleClicked);
        const oldHeight = toolbar.style.height;
        const oldShrink = toolbar.style.flexShrink;
        toolbar.style.height = "auto";
        toolbar.style.flexShrink = "0";
        const resize = () => window.dispatchEvent(new Event("resize"));
        const watchToolbar = new ResizeObserver(resize);
        watchToolbar.observe(toolbar);
        const timer = setInterval(render,100);
        render();
        return {task,host,group,dispose() {
            clearInterval(timer);
            perspective.removeEventListener("dblclick",updateClickRay,true);
            perspective.removeEventListener("canvas.doubleclicked",onDoubleClicked);
            watchToolbar.disconnect();
            updateNativeProjections([]);
            guide.dispose();
            group.remove();
            toolbar.style.height = oldHeight;
            toolbar.style.flexShrink = oldShrink;
            if (toolbar.isConnected) resize();
            for (const state of tiles.values()) {
                markTile(state,null,"");
                state.overlay.remove();
            }
        }};
    }

    function findWorkspace() {
        const task = route();
        if (active && active.task === task && active.host.isConnected && active.group.isConnected) return;
        if (active) { active.dispose(); active = null; }
        if (!task) return;
        const host = document.querySelector(".cvat-canvas3d-perspective");
        const toolbar = document.querySelector(".cvat-annotation-header");
        if (!host || !toolbar || toolbar.querySelector(".cvat-vf-camera-layers")) return;
        const view = viewFrom(host);
        if (view) active = attach(task,host,toolbar,view);
    }

    const observer = new MutationObserver(findWorkspace);
    observer.observe(document.documentElement,{childList:true,subtree:true});
    globalThis[stopKey] = () => {
        observer.disconnect();
        if (active) active.dispose();
        active = null;
        delete globalThis[stopKey];
    };
    findWorkspace();
})();
